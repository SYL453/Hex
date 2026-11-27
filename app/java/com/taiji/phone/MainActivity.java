package com.taiji.phone;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Rect;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.PermissionRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

public class MainActivity extends Activity {
    private WebView web;
    private ValueCallback<Uri[]> filePathCallback;
    private FrameLayout overlay;
    private static final int FILE_CHOOSER_REQ = 1001;
    private static final int LOCATION_REQ = 1002;
    private static final int AUDIO_REQ = 1003;

    private int dp(int v) { return (int) (v * getResources().getDisplayMetrics().density + 0.5f); }

    @Override
    @SuppressWarnings("deprecation")
    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setSupportZoom(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        web.addJavascriptInterface(new Bridge(), "Android");

        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            request.grant(new String[]{
                                PermissionRequest.RESOURCE_AUDIO_CAPTURE,
                                PermissionRequest.RESOURCE_VIDEO_CAPTURE
                            });
                        } catch (Exception e) {
                            try { request.deny(); } catch (Exception ignored) {}
                        }
                    }
                });
            }

            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                callback.invoke(origin, true, true);
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) { filePathCallback.onReceiveValue(null); }
                filePathCallback = callback;
                Intent intent = null;
                try { intent = params.createIntent(); } catch (Exception e) { intent = null; }
                if (intent == null) {
                    intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                }
                try { startActivityForResult(intent, FILE_CHOOSER_REQ); }
                catch (Exception e) { filePathCallback = null; return false; }
                return true;
            }
        });

        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setBackgroundColor(0xFF111111);
        setContentView(web);
        applyGestureExclusion();
        requestLocationPermission();
        requestAudioPermission();
        web.loadUrl("file:///android_asset/index.html");
    }

    /**
     * 把屏幕左缘 ~26dp 从系统「侧滑返回」手势区里排除掉，
     * 这样在左侧右滑时手势会交给 WebView（H5 的抽屉才有机会响应）。
     * 仅 Android 10 (API 29) 及以上支持；更低的系统本来就没有全面屏手势。
     */
    private void applyGestureExclusion() {
        if (web == null) return;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return;
        web.post(new Runnable() {
            @Override
            public void run() {
                if (web == null || web.getWidth() <= 0 || web.getHeight() <= 0) return;
                int edge = (int) (26 * getResources().getDisplayMetrics().density);
                List<Rect> rects = new ArrayList<>();
                rects.add(new Rect(0, 0, Math.min(edge, web.getWidth()), web.getHeight()));
                try { web.setSystemGestureExclusionRects(rects); } catch (Throwable ignored) {}
            }
        });
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyGestureExclusion();
    }

    private void requestLocationPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                if (checkSelfPermission("android.permission.ACCESS_FINE_LOCATION") != PackageManager.PERMISSION_GRANTED
                        && checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION") != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{
                            "android.permission.ACCESS_FINE_LOCATION",
                            "android.permission.ACCESS_COARSE_LOCATION"
                    }, LOCATION_REQ);
                }
            } catch (Exception ignored) {}
        }
    }

    private void requestAudioPermission() {
        try {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
            if (checkSelfPermission("android.permission.RECORD_AUDIO") == PackageManager.PERMISSION_GRANTED) return;
            requestPermissions(new String[]{"android.permission.RECORD_AUDIO"}, AUDIO_REQ);
        } catch (Exception e) { }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        if (requestCode == LOCATION_REQ) {
            return;
        }
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
    }

    /** 暴露给网页调用的桥：openBrowser / 版本号 / 应用内更新 */
    public class Bridge {
        /** H5 侧边栏开合时调用：false = 抽屉打开中，期间左缘手势全交给 H5 */
        @JavascriptInterface
        public void setSwipeEnabled(boolean on) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { applyGestureExclusion(); }
            });
        }

        @JavascriptInterface
        public boolean isDrawerGestureExcluded() {
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q;
        }

        @JavascriptInterface
        public void openBrowser(final String url) {
            runOnUiThread(new Runnable() {
                public void run() { showBrowser(url); }
            });
        }

        @JavascriptInterface
        public int getVersionCode() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return pi.versionCode;
            } catch (Exception e) { return 0; }
        }

        @JavascriptInterface
        public String getVersionName() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return pi.versionName == null ? "" : pi.versionName;
            } catch (Exception e) { return ""; }
        }

        @JavascriptInterface
        public void downloadUpdate(final String url) {
            runOnUiThread(new Runnable() {
                public void run() { downloadAndInstall(url); }
            });
        }
    }

    /** 下载 APK 到应用私有目录，完成后拉起系统安装器（用户自己确认安装） */
    private void downloadAndInstall(final String url) {
        if (url == null || url.length() == 0) { toast("更新地址为空"); return; }
        toast("开始下载更新…");
        new Thread(new Runnable() {
            public void run() {
                try {
                    File dir = getExternalFilesDir("updates");
                    if (dir == null) dir = getFilesDir();
                    if (dir != null && !dir.exists()) dir.mkdirs();
                    final File apk = new File(dir, "hex-update.apk");

                    HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
                    conn.setInstanceFollowRedirects(true);
                    conn.setConnectTimeout(20000);
                    conn.setReadTimeout(120000);
                    conn.setRequestProperty("User-Agent", "Hex-Android");
                    InputStream in = conn.getInputStream();
                    FileOutputStream out = new FileOutputStream(apk);
                    byte[] buf = new byte[8192];
                    int n;
                    while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                    out.flush(); out.close(); in.close(); conn.disconnect();

                    runOnUiThread(new Runnable() { public void run() { installApk(apk); } });
                } catch (final Exception e) {
                    runOnUiThread(new Runnable() {
                        public void run() { toast("更新下载失败：" + (e.getMessage() == null ? e.toString() : e.getMessage())); }
                    });
                }
            }
        }).start();
    }

    private void installApk(File apk) {
        if (apk == null || !apk.exists()) { toast("安装包不存在"); return; }
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        Uri uri;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            uri = Uri.parse("content://com.taiji.phone.fileprovider/" + apk.getName());
        } else {
            uri = Uri.fromFile(apk);
        }
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        try {
            startActivity(intent);
        } catch (Exception e) {
            toast("请先在系统设置里允许本应用「安装未知应用」，再点一次更新");
        }
    }

    private void toast(final String msg) {
        try { Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show(); } catch (Exception ignored) {}
    }

    /** App 内浏览器：顶部工具栏 + 第二个 WebView，覆盖在页面上方 */
    @SuppressLint({"SetJavaScriptEnabled", "SetJavaScriptEnabled"})
    private void showBrowser(String url) {
        if (overlay != null) { overlay.setVisibility(View.VISIBLE); return; }

        overlay = new FrameLayout(this);
        overlay.setBackgroundColor(Color.WHITE);

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setBackgroundColor(Color.WHITE);

        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setBackgroundColor(0xFFF7F7FA);
        bar.setPadding(dp(10), dp(10), dp(10), dp(10));

        TextView back = new TextView(this);
        back.setText("\u2039");
        back.setTextSize(24);
        back.setTextColor(0xFF3A3A3C);
        back.setPadding(dp(10), dp(2), dp(12), dp(2));

        final TextView title = new TextView(this);
        title.setText("\u5c0f\u7ea2\u4e66");
        title.setTextSize(16);
        title.setTextColor(0xFF1C1C1E);
        title.setGravity(Gravity.CENTER);
        title.setSingleLine(true);
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        title.setLayoutParams(tp);

        TextView reload = new TextView(this);
        reload.setText("\u27f3");
        reload.setTextSize(19);
        reload.setTextColor(0xFF3A3A3C);
        reload.setPadding(dp(10), dp(2), dp(10), dp(2));

        TextView close = new TextView(this);
        close.setText("\u2715");
        close.setTextSize(18);
        close.setTextColor(0xFF3A3A3C);
        close.setPadding(dp(10), dp(2), dp(10), dp(2));

        bar.addView(back); bar.addView(title); bar.addView(reload); bar.addView(close);

        final WebView wv = new WebView(this);
        WebSettings ws = wv.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setLoadWithOverviewMode(true);
        ws.setUseWideViewPort(true);
        ws.setBuiltInZoomControls(false);
        ws.setDisplayZoomControls(false);
        ws.setSupportZoom(false);
        ws.setMediaPlaybackRequiresUserGesture(false);
        try {
            String ua = ws.getUserAgentString();
            ua = ua.replace("; wv", "").replace("Version/4.0 ", "");
            ws.setUserAgentString(ua);
        } catch (Exception e) { }
        wv.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String u) {
                String t = view.getTitle();
                if (t != null && t.length() > 0) { title.setText(t); }
            }
        });
        wv.setWebChromeClient(new WebChromeClient());
        wv.loadUrl(url);

        back.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { if (wv.canGoBack()) { wv.goBack(); } }
        });
        reload.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { wv.reload(); }
        });
        close.setOnClickListener(new View.OnClickListener() {
            public void onClick(View v) { closeBrowser(); }
        });

        col.addView(bar);
        col.addView(wv, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        overlay.addView(col, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        addContentView(overlay, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private void closeBrowser() {
        if (overlay != null) {
            ViewGroup parent = (ViewGroup) overlay.getParent();
            if (parent != null) { parent.removeView(overlay); }
            overlay = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_CHOOSER_REQ) {
            if (filePathCallback == null) { super.onActivityResult(requestCode, resultCode, data); return; }
            Uri[] results = null;
            if (resultCode == Activity.RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int count = data.getClipData().getItemCount();
                    results = new Uri[count];
                    for (int i = 0; i < count; i++) { results[i] = data.getClipData().getItemAt(i).getUri(); }
                } else if (data.getData() != null) {
                    results = new Uri[]{ data.getData() };
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        if (overlay != null) { closeBrowser(); return; }
        if (web == null) { super.onBackPressed(); return; }
        // 先问 H5：抽屉 / 弹层开着时只关它，不退页面也不退出 App
        web.evaluateJavascript("(window.__h5Back && window.__h5Back()) ? '1' : '0'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (v != null && v.indexOf('1') >= 0) return;   // H5 已经消费掉了
                if (web != null && web.canGoBack()) web.goBack();
                else MainActivity.super.onBackPressed();
            }
        });
    }

    @Override
    protected void onDestroy() {
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }
}
