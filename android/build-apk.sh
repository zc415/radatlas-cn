#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/home/antigravity/radatlas-cn"
SDK_DIR="/opt/android-sdk"
BT_DIR="$SDK_DIR/build-tools/35.0.0"
PLATFORM_JAR="$SDK_DIR/platforms/android-35/android.jar"
ANDROID_DIR="$PROJECT_DIR/android"
BUILD_DIR="$ANDROID_DIR/build"
OUT_APK="$PROJECT_DIR/RadAtlasCN-v2.0.apk"

echo "[1/7] Building web bundle (Vite)..."
cd "$PROJECT_DIR"
npm run build

echo "[2/7] Preparing Android build directory & copying offline web assets..."
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/compiled" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$BUILD_DIR/assets/www"
cp -r "$PROJECT_DIR/dist/." "$BUILD_DIR/assets/www/"

echo "[3/7] Compiling Android resources with aapt2..."
"$BT_DIR/aapt2" compile --dir "$ANDROID_DIR/res" -o "$BUILD_DIR/compiled/res.zip"

"$BT_DIR/aapt2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$ANDROID_DIR/AndroidManifest.xml" \
  --java "$BUILD_DIR/gen" \
  -A "$BUILD_DIR/assets" \
  -o "$BUILD_DIR/unsigned.apk" \
  "$BUILD_DIR/compiled/res.zip" \
  --auto-add-overlay

echo "[4/7] Compiling Java sources..."
javac --release 11 -classpath "$PLATFORM_JAR" \
  -d "$BUILD_DIR/classes" \
  "$BUILD_DIR/gen/cn/radatlas/medical/R.java" \
  "$ANDROID_DIR/src/cn/radatlas/medical/MainActivity.java"

echo "[5/7] Converting bytecode to DEX with d8..."
"$BT_DIR/d8" \
  --lib "$PLATFORM_JAR" \
  --min-api 24 \
  --output "$BUILD_DIR/dex" \
  $(find "$BUILD_DIR/classes" -name "*.class")

echo "[6/7] Adding classes.dex and aligning APK..."
cd "$BUILD_DIR/dex"
zip -u "$BUILD_DIR/unsigned.apk" classes.dex
"$BT_DIR/zipalign" -f -p 4 "$BUILD_DIR/unsigned.apk" "$BUILD_DIR/aligned.apk"

echo "[7/7] Signing APK with debug/release demo keystore..."
KS="$BUILD_DIR/radatlas-debug.keystore"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -v \
    -keystore "$KS" \
    -storepass android -alias radatlas -keypass android \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=RadAtlas CN, OU=Medical Imaging, O=RadAtlas, L=Beijing, S=BJ, C=CN" >/dev/null 2>&1
fi

"$BT_DIR/apksigner" sign \
  --ks "$KS" \
  --ks-pass pass:android \
  --key-pass pass:android \
  --out "$OUT_APK" \
  "$BUILD_DIR/aligned.apk"

"$BT_DIR/apksigner" verify --verbose "$OUT_APK"
ls -lh "$OUT_APK"
echo "DONE: $OUT_APK"
