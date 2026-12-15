#!/bin/bash
# Build APK "Học cùng ếch cốm". Biến: VC (versionCode), VN (versionName)
# Cần: /home/user/tools (aapt2 + android-framework.jar từ apktool-lib 3.0.3, dalvik-dx 16.0.1,
# apksig 2.3.0, android-all 13-robolectric-9030017 — đều trên Maven Central).
set -e
T=${T:-/home/user/tools}; A=$(cd "$(dirname "$0")" && pwd); W=${W:-$A/../web/www}; O=${O:-/home/user/hoc/out}
KEY=${KEY:-/mnt/project-files/hoc-cung-ech-com/.signing}
VC=${VC:-1}; VN=${VN:-1.0.0}
rm -rf $O; mkdir -p $O/classes $O/assets $O/tools
cp -r $W $O/assets/www
$T/prebuilt/linux/aapt2 compile --dir $A/res -o $O/res.zip
$T/prebuilt/linux/aapt2 link -I $T/prebuilt/android-framework.jar --manifest $A/AndroidManifest.xml -A $O/assets $O/res.zip \
  -0 ogg -0 woff2 -0 png \
  --min-sdk-version 24 --target-sdk-version 33 --version-code $VC --version-name $VN --java $O/gen -o $O/base.apk
javac --release 8 -cp $T/android-all-13-robolectric-9030017.jar -nowarn -Xlint:-options -d $O/classes \
  $(find $A/src $O/gen -name '*.java') 2>&1 | grep -v JAVA_TOOL || true
java -cp $T/dalvik-dx-16.0.1.jar com.android.dx.command.Main --dex --min-sdk-version=24 --output=$O/classes.dex $O/classes 2>&1 | grep -v JAVA_TOOL || true
cp $O/base.apk $O/unsigned.apk
(cd $O && zip -q -0 unsigned.apk classes.dex)
python3 -I $A/tools-src/align.py $O/unsigned.apk $O/aligned.apk
javac -nowarn -cp $T/apksig-2.3.0.jar -d $O/tools $A/tools-src/*.java 2>&1 | grep -v JAVA_TOOL || true
JX="--add-exports java.base/sun.security.x509=ALL-UNNAMED --add-exports java.base/sun.security.pkcs=ALL-UNNAMED --add-exports java.base/sun.security.util=ALL-UNNAMED"
java $JX -cp $T/apksig-2.3.0.jar:$O/tools Sign $O/aligned.apk $O/app.apk $KEY/hoccungechcom.p12 $KEY/pass.txt hoccungechcom 2>&1 | grep -v JAVA_TOOL || true
java $JX -cp $T/apksig-2.3.0.jar:$O/tools Verify $O/app.apk 2>&1 | grep -v JAVA_TOOL || true
ls -la $O/app.apk
