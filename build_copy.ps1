# 苔机 · 副本构建脚本
# 与原 build_apk.ps1 的区别：
#   1) 用 release keystore（taiji）签名 —— 与当前已安装的「苔机-修改版」同签名，可直接覆盖安装
#      （原脚本用 debug.keystore，签名不同，装的时候会要求先卸载）
#   2) 构建全程在 ASCII 路径下进行
#      （aapt2 / d8 / apksigner 遇到含中文的路径会报 "No such file or directory"，
#        所以 build-tools、android.jar、keystore 都要镜像到 ASCII 目录）
#   3) 输出 v1+v2+v3 三重签名
#   4) 构建后自检：index.html 与 web/ 源逐字节一致 / dex 存在 / zip 完整
$ErrorActionPreference = 'Continue'   # 原生工具的警告不该中断构建；每步都显式检查 $LASTEXITCODE

$SRC = $PSScriptRoot   # 跟着脚本走，不再写死目录
$SDK = 'C:\Users\邓嘉敏\Documents\ChatGPT\基础款小手机\android_build\sdk'
$JDK = 'C:\Program Files\Java\jdk-11.0.16.1'
$DST = 'C:\Users\Public\taiji-copy-build'
# 签名口令：从环境变量读取，不要把真实口令写进仓库
$KSPASS = $env:HEX_KS_PASS
if (-not $KSPASS) { throw '请先设置环境变量 HEX_KS_PASS（你的 keystore 口令）' }
$ALIAS  = 'taiji'

$env:JAVA_HOME = $JDK
$bt  = "$DST\build-tools"
$aj  = "$DST\android.jar"
$KS  = "$DST\taiji-release.keystore"
$app = "$DST\app"
$out = "$DST\out"
$OUTAPK = "$DST\taiji-copy.apk"

foreach ($p in @("$SDK\build-tools\34.0.0", "$SDK\platforms\android-34\android.jar",
                 "$SRC\tools\taiji-release.keystore", "$SRC\app\AndroidManifest.xml",
                 "$SRC\app\java\com\taiji\phone\MainActivity.java", "$SRC\web\assets\index.html")) {
  if (-not (Test-Path $p)) { throw "缺少依赖: $p" }
}

Write-Output "== 0. 准备 ASCII 构建环境 =="
New-Item -ItemType Directory -Force -Path $DST | Out-Null
if (-not (Test-Path "$bt\aapt2.exe")) {
  Write-Output "   镜像 build-tools ..."
  Remove-Item -Recurse -Force $bt -ErrorAction SilentlyContinue
  Copy-Item "$SDK\build-tools\34.0.0" $bt -Recurse -Force
}
if (-not (Test-Path $aj)) { Copy-Item "$SDK\platforms\android-34\android.jar" $aj -Force }
Copy-Item "$SRC\tools\taiji-release.keystore" $KS -Force
Remove-Item -Recurse -Force $out -ErrorAction SilentlyContinue
Remove-Item -Force $OUTAPK -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force $app -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $out | Out-Null
Copy-Item "$SRC\app" $app -Recurse -Force
Copy-Item "$SRC\web\assets\index.html" "$app\assets\index.html" -Force

# 个人定制层（custom/）一起打包；不存在就跳过
if (Test-Path "$SRC\web\assets\custom") {
  Remove-Item -Recurse -Force "$app\assets\custom" -ErrorAction SilentlyContinue
  Copy-Item "$SRC\web\assets\custom" "$app\assets\custom" -Recurse -Force
  Write-Output "   custom/ 已打包（个人定制层，更新时不会被覆盖）"
}

# 通道注入：使用 -Channel custom 构建个人部署；默认 official
$CHANNEL = 'official'
if ($args.Count -gt 0 -and $args[0]) { $CHANNEL = $args[0] }
$htmlPath = "$app\assets\index.html"
$html = [System.IO.File]::ReadAllText($htmlPath, [System.Text.Encoding]::UTF8)
$html = $html.Replace('__HEX_CHANNEL__', $CHANNEL)
[System.IO.File]::WriteAllText($htmlPath, $html, (New-Object System.Text.UTF8Encoding($false)))
Write-Output ("   index.html 同步 " + (Get-Item $htmlPath).Length + " 字节  channel=" + $CHANNEL)

Write-Output "== 1. aapt2 compile 资源 =="
& "$bt\aapt2.exe" compile --dir "$app\res" -o "$out\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Output "== 2. aapt2 link（含 assets） =="
& "$bt\aapt2.exe" link -o "$out\unsigned.apk" -I "$aj" --manifest "$app\AndroidManifest.xml" -R "$out\res.zip" -A "$app\assets" --min-sdk-version 24 --target-sdk-version 34 --version-code 124 --version-name 4.03
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Output "== 3. javac =="
New-Item -ItemType Directory -Force -Path "$out\classes" | Out-Null
$javaFiles = (Get-ChildItem -Recurse "$app\java\*.java" | ForEach-Object { $_.FullName })
& "$JDK\bin\javac.exe" -encoding UTF-8 -nowarn -source 8 -target 8 -bootclasspath "$aj" -d "$out\classes" $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Output "== 4. d8 生成 dex =="
New-Item -ItemType Directory -Force -Path "$out\dex" | Out-Null
$classes = (Get-ChildItem -Recurse "$out\classes\*.class" | ForEach-Object { $_.FullName })
& "$bt\d8.bat" --lib "$aj" --min-api 24 --output "$out\dex" $classes
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Output "== 5. 写入 classes.dex =="
python "$SRC\add_dex.py" "$out\unsigned.apk" "$out\dex\classes.dex"
if ($LASTEXITCODE -ne 0) { throw "add dex failed" }

Write-Output "== 6. zipalign =="
& "$bt\zipalign.exe" -f -p 4 "$out\unsigned.apk" "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

Write-Output "== 7. 签名（release / v1+v2+v3） =="
& "$bt\apksigner.bat" sign --ks $KS --ks-key-alias $ALIAS --ks-pass "pass:$KSPASS" --key-pass "pass:$KSPASS" --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out $OUTAPK "$out\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

Write-Output "== 8. 签名校验 =="
& "$bt\apksigner.bat" verify --verbose "$OUTAPK"
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

Write-Output "== 9. 内容自检 =="
$check = @"
import zipfile, sys
apk = r'$OUTAPK'
src = r'$app\assets\index.html'
z = zipfile.ZipFile(apk); names = z.namelist()
inner = z.read('assets/index.html'); disk = open(src, 'rb').read()
print('  APK 条目   :', ', '.join(names))
print('  index.html : 打包 %d / 源 %d 字节' % (len(inner), len(disk)))
ok = (inner == disk); print('  内容一致   :', 'YES' if ok else 'NO')
dex = z.read('classes.dex') if 'classes.dex' in names else b''
print('  classes.dex:', len(dex), '字节')
bad = z.testzip(); print('  zip 完整性 :', 'OK' if bad is None else 'CORRUPT')
sys.exit(0 if (ok and bad is None and dex) else 1)
"@
Set-Content -Path "$DST\selfcheck.py" -Value $check -Encoding UTF8
python "$DST\selfcheck.py"
if ($LASTEXITCODE -ne 0) { throw "内容自检失败" }

Write-Output "== DONE =="
$fi = Get-Item $OUTAPK
Write-Output ("  " + $fi.FullName + "  " + $fi.Length + " 字节")
Write-Output ("  sha256 = " + (Get-FileHash $OUTAPK -Algorithm SHA256).Hash.ToLower())
