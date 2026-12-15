package vn.hoccungechcom.app;

import android.Manifest;
import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.ResolveInfo;
import android.speech.RecognitionService;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Vỏ Android cho app "Học cùng ếch cốm": hiển thị phần web trong assets/www,
 * cho phép dùng giọng đọc của máy (TextToSpeech), nhận giọng nói của bé
 * (SpeechRecognizer), máy ảnh, micro và chọn ảnh. Không có mạng, không quảng cáo.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int REQ_WEB = 7, REQ_MIC = 8, REQ_FILE = 9;
    private WebView web;
    private PermissionRequest pending;
    private String[] pendingRes;
    private ValueCallback<Uri[]> fileCb;
    private TextToSpeech tts;
    private volatile int ttsStatus = 0; // 0 đang khởi động, 1 sẵn sàng, -1 lỗi
    private SpeechRecognizer sr;
    private String pendingListenLang;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private long lastRms = 0;
    // thử lần lượt: dịch vụ nghe của Google (offline trước), rồi dịch vụ mặc định của máy, rồi không ép offline
    private int srAttempt = 0;
    private boolean srGotSound = false;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFFDDF5FB);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Bridge(), "EchApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || !path.startsWith("/www/") || path.contains("..")) return null;
                try {
                    InputStream in = getAssets().open(path.substring(1));
                    String m = mime(path);
                    boolean text = m.startsWith("text") || m.endsWith("javascript") || m.endsWith("json") || m.endsWith("svg+xml");
                    WebResourceResponse r = new WebResourceResponse(m, text ? "utf-8" : null, in);
                    Map<String, String> h = new HashMap<String, String>();
                    h.put("Access-Control-Allow-Origin", "*");
                    h.put("Cache-Control", "no-cache");
                    r.setResponseHeaders(h);
                    return r;
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, null);
                }
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return !HOST.equals(req.getUrl().getHost());
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    public void run() { handleWebPermission(request); }
                });
            }
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("image/*");
                try {
                    startActivityForResult(Intent.createChooser(i, "Chọn ảnh"), REQ_FILE);
                } catch (Exception e) {
                    fileCb = null;
                    return false;
                }
                return true;
            }
        });
        setContentView(web);
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            public void onInit(int status) { ttsStatus = status == TextToSpeech.SUCCESS ? 1 : -1; }
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            public void onStart(String id) { }
            public void onDone(String id) { done(id); }
            @Override public void onError(String id) { done(id); }
            @Override public void onStop(String id, boolean interrupted) { done(id); }
            private void done(final String id) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id) + ")"); }
        });
        if (state != null) web.restoreState(state);
        else web.loadUrl("https://" + HOST + "/www/index.html");
    }

    private void handleWebPermission(PermissionRequest request) {
        List<String> res = new ArrayList<String>();
        List<String> need = new ArrayList<String>();
        for (String r : request.getResources()) {
            if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r)) {
                res.add(r);
                if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) need.add(Manifest.permission.CAMERA);
            } else if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) {
                res.add(r);
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) need.add(Manifest.permission.RECORD_AUDIO);
            }
        }
        if (res.isEmpty()) { request.deny(); return; }
        String[] ra = res.toArray(new String[0]);
        if (need.isEmpty()) { request.grant(ra); return; }
        if (pending != null) pending.deny();
        pending = request;
        pendingRes = ra;
        requestPermissions(need.toArray(new String[0]), REQ_WEB);
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".ogg")) return "audio/ogg";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private void js(final String code) {
        ui.post(new Runnable() { public void run() { if (web != null) web.evaluateJavascript(code, null); } });
    }

    private void srEvent(JSONObject o) { js("window.__sr && window.__sr(" + o.toString() + ")"); }

    private void srError(String code) {
        try { JSONObject o = new JSONObject(); o.put("type", "error"); o.put("code", code); srEvent(o); } catch (Exception e) { }
    }

    private void startListening(String lang) {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { srError("unavailable"); return; }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingListenLang = lang;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            return;
        }
        startAttempt(lang, 0);
    }

    private ComponentName googleRecognizer() {
        try {
            List<ResolveInfo> list = getPackageManager().queryIntentServices(new Intent(RecognitionService.SERVICE_INTERFACE), 0);
            for (ResolveInfo r : list) {
                if (r.serviceInfo != null && "com.google.android.googlequicksearchbox".equals(r.serviceInfo.packageName))
                    return new ComponentName(r.serviceInfo.packageName, r.serviceInfo.name);
            }
        } catch (Exception e) { }
        return null;
    }

    private void startAttempt(final String lang, final int attempt) {
        srAttempt = attempt; srGotSound = false;
        if (sr != null) { try { sr.destroy(); } catch (Exception e) { } sr = null; }
        ComponentName g = googleRecognizer();
        if (attempt == 0 && g != null) sr = SpeechRecognizer.createSpeechRecognizer(this, g);
        else sr = SpeechRecognizer.createSpeechRecognizer(this);
        sr.setRecognitionListener(new RecognitionListener() {
            public void onReadyForSpeech(Bundle b) { send("ready", null); }
            public void onBeginningOfSpeech() { }
            public void onRmsChanged(float v) {
                long now = System.currentTimeMillis();
                if (now - lastRms < 80) return;
                lastRms = now;
                try { JSONObject o = new JSONObject(); o.put("type", "rms"); o.put("v", (double) v); srEvent(o); } catch (Exception e) { }
            }
            public void onBufferReceived(byte[] b) { }
            public void onEndOfSpeech() { }
            public void onError(int err) {
                // lỗi do dịch vụ/ngôn ngữ (không phải do bé im lặng): thử cách khác
                boolean svc = err == 5 || err == 9 || err == 11 || err == 12 || err == 13 || err == 2 || err == 4 || err == 10;
                if (svc && srAttempt < 2) { final int next = srAttempt + 1; ui.post(new Runnable() { public void run() { startAttempt(lang, next); } }); return; }
                srError("e" + err);
            }
            public void onResults(Bundle b) { send("result", b); }
            public void onPartialResults(Bundle b) { send("partial", b); }
            public void onEvent(int t, Bundle b) { }
            private void send(String type, Bundle b) {
                try {
                    JSONObject o = new JSONObject();
                    o.put("type", type);
                    JSONArray arr = new JSONArray();
                    if (b != null) {
                        ArrayList<String> list = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        if (list != null) for (String x : list) arr.put(x);
                    }
                    o.put("texts", arr);
                    srEvent(o);
                } catch (Exception e) { }
            }
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, attempt < 2);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1500L);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 2500L);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        try { sr.startListening(i); } catch (Exception e) { srError("start"); }
    }

    private void stopListening() {
        if (sr != null) { try { sr.cancel(); sr.destroy(); } catch (Exception e) { } sr = null; }
    }

    /** Cầu nối gọi từ JavaScript: window.EchApp.* */
    private class Bridge {
        @JavascriptInterface
        public String ttsState(String lang) {
            if (ttsStatus == 0) return "init";
            if (ttsStatus < 0) return "none";
            try {
                int r = tts.isLanguageAvailable(Locale.forLanguageTag(lang));
                return r >= TextToSpeech.LANG_AVAILABLE ? "ready" : "none";
            } catch (Exception e) { return "none"; }
        }
        @JavascriptInterface
        public void speak(String text, String lang, double rate, double pitch, String id) {
            if (ttsStatus != 1 || text == null) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id) + ")"); return; }
            try {
                tts.setLanguage(Locale.forLanguageTag(lang));
                tts.setSpeechRate((float) rate);
                tts.setPitch((float) pitch);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
            } catch (Exception e) {
                js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id) + ")");
            }
        }
        @JavascriptInterface
        public void stopSpeak() { try { if (tts != null) tts.stop(); } catch (Exception e) { } }
        @JavascriptInterface
        public boolean srAvailable() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }
        @JavascriptInterface
        public void listen(final String lang) { ui.post(new Runnable() { public void run() { startListening(lang); } }); }
        @JavascriptInterface
        public void stopListen() { ui.post(new Runnable() { public void run() { stopListening(); } }); }
        @JavascriptInterface
        public void exit() { ui.post(new Runnable() { public void run() { finishAndRemoveTask(); } }); }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        if (code == REQ_FILE) {
            if (fileCb != null) {
                Uri u = (result == RESULT_OK && data != null) ? data.getData() : null;
                fileCb.onReceiveValue(u != null ? new Uri[]{u} : null);
                fileCb = null;
            }
            return;
        }
        super.onActivityResult(code, result, data);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code == REQ_WEB && pending != null) {
            boolean ok = res.length > 0;
            for (int r : res) if (r != PackageManager.PERMISSION_GRANTED) ok = false;
            if (ok) pending.grant(pendingRes); else pending.deny();
            pending = null;
            pendingRes = null;
        } else if (code == REQ_MIC) {
            String lang = pendingListenLang;
            pendingListenLang = null;
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED && lang != null) startListening(lang);
            else srError("permission");
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__back ? window.__back() : 'exit'", new ValueCallback<String>() {
            public void onReceiveValue(String v) {
                if (v == null || v.contains("exit")) MainActivity.super.onBackPressed();
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    protected void onPause() {
        super.onPause();
        stopListening();
        try { if (tts != null) tts.stop(); } catch (Exception e) { }
        web.evaluateJavascript("window.__pause && window.__pause()", null);
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.__resume && window.__resume()", null);
    }

    @Override
    protected void onDestroy() {
        stopListening();
        if (tts != null) { try { tts.shutdown(); } catch (Exception e) { } }
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
