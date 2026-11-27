$ErrorActionPreference = 'Stop'
$src = 'C:\Users\邓嘉敏\Documents\ChatGPT\基础款小手机\android_build'
$dst = 'C:\Users\Public\apkbuild'
$jdk = 'C:\Program Files\Java\jdk-11.0.16.1'
$env:JAVA_HOME = $jdk

Write-Output "== prepare (keep keystore) =="
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Remove-Item -Recurse -Force "$dst\build-tools" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "$dst\app" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "$dst\out" -ErrorAction SilentlyContinue
Copy-Item "$src\sdk\build-tools\34.0.0" "$dst\build-tools" -Recurse -Force
Copy-Item "$src\sdk\platforms\android-34\android.jar" "$dst\android.jar" -Force
Copy-Item "$src\app" "$dst\app" -Recurse -Force
$bt = "$dst\build-tools"; $aj = "$dst\android.jar"; $app = "$dst\app"; $out = "$dst\out"
New-Item -ItemType Directory -Force -Path $out | Out-Null

Write-Output "== aapt2 compile =="
& "$bt\aapt2.exe" compile --dir "$app\res" -o "$out\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Output "== aapt2 link =="
& "$bt\aapt2.exe" link -o "$out\unsigned.apk" -I "$aj" --manifest "$app\AndroidManifest.xml" -R "$out\res.zip" -A "$app\assets" --min-sdk-version 24 --target-sdk-version 34 --version-code 36 --version-name 3.15
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Output "== javac =="
New-Item -ItemType Directory -Force -Path "$out\classes" | Out-Null
& "$jdk\bin\javac.exe" -encoding UTF-8 -source 8 -target 8 -bootclasspath "$aj" -d "$out\classes" "$app\java\com\taiji\phone\MainActivity.java"
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Output "== d8 =="
New-Item -ItemType Directory -Force -Path "$out\dex" | Out-Null
$classes = (Get-ChildItem -Recurse "$out\classes\*.class" | ForEach-Object { $_.FullName })
& "$bt\d8.bat" --lib "$aj" --min-api 24 --output "$out\dex" $classes
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Output "== add classes.dex =="
python "$src\add_dex.py" "$out\unsigned.apk" "$out\dex\classes.dex"
if ($LASTEXITCODE -ne 0) { throw "add dex failed" }

Write-Output "== zipalign =="
& "$bt\zipalign.exe" -f -p 4 "$out\unsigned.apk" "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

Write-Output "== keystore =="
$ks = "$dst\debug.keystore"  # 演示用，正式发布请换成自己的 keystore
if (!(Test-Path $ks)) {
  & "$jdk\bin\keytool.exe" -genkeypair -v -keystore $ks -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
  if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
} else { Write-Output "reuse existing keystore" }

Write-Output "== sign =="
& "$bt\apksigner.bat" sign --ks $ks --ks-pass pass:android --key-pass pass:android --v1-signing-enabled true --v2-signing-enabled true --out "$dst\taiji.apk" "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

Write-Output "== verify =="
& "$bt\apksigner.bat" verify --verbose "$dst\taiji.apk"
Write-Output "== DONE =="
Get-Item "$dst\taiji.apk" | Select-Object FullName, Length
