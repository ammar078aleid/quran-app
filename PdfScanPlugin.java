package com.quran.muthabbit;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.os.PowerManager;
import android.view.ActionMode;
import android.view.Menu;
import android.view.MenuItem;
import android.view.Window;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONObject;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.CancellationSignal;
import android.os.Environment;
import android.provider.OpenableColumns;
import android.provider.Settings;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.RandomAccessFile;
import android.util.Base64;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@CapacitorPlugin(name = "PdfScan")
public class PdfScanPlugin extends Plugin {
  private final List<Uri> pending = new ArrayList<>();

  @Override
  public void load() {
    collect(getActivity().getIntent());
  }

  @Override
  protected void handleOnNewIntent(Intent intent) {
    super.handleOnNewIntent(intent);
    collect(intent);
    try {
      if (wkGo.length() > 0) notifyListeners("widgetGo", new JSObject());
    } catch (Throwable t) {
    }
  }

  @SuppressWarnings("deprecation")
  private void collect(Intent i) {
    if (i == null) return;
    try {
      String go = i.getStringExtra("qm_go");
      if (go != null && go.length() > 0 && go.length() <= 8) {
        wkGo = go;
        i.removeExtra("qm_go");
      }
    } catch (Throwable t) {
    }
    if (i.getAction() == null) return;
    String a = i.getAction();
    synchronized (pending) {
      if (Intent.ACTION_SEND.equals(a)) {
        Uri u = i.getParcelableExtra(Intent.EXTRA_STREAM);
        if (u == null && i.getClipData() != null && i.getClipData().getItemCount() > 0) {
          u = i.getClipData().getItemAt(0).getUri();
        }
        if (u != null) pending.add(u);
      } else if (Intent.ACTION_SEND_MULTIPLE.equals(a)) {
        ArrayList<Uri> l = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
        if (l != null) pending.addAll(l);
      } else if (Intent.ACTION_VIEW.equals(a) && i.getData() != null) {
        pending.add(i.getData());
      }
    }
  }

  private boolean granted() {
    if (Build.VERSION.SDK_INT >= 30) return Environment.isExternalStorageManager();
    return ContextCompat.checkSelfPermission(getContext(), Manifest.permission.READ_EXTERNAL_STORAGE)
        == PackageManager.PERMISSION_GRANTED;
  }

  private boolean allFilesDeclared() {
    if (Build.VERSION.SDK_INT < 30) return true;
    try {
      String[] r = getContext().getPackageManager()
          .getPackageInfo(getContext().getPackageName(), PackageManager.GET_PERMISSIONS).requestedPermissions;
      if (r != null) for (String p : r) if ("android.permission.MANAGE_EXTERNAL_STORAGE".equals(p)) return true;
    } catch (Exception e) {
    }
    return false;
  }

  @PluginMethod
  public void hasAccess(PluginCall call) {
    JSObject o = new JSObject();
    o.put("granted", granted());
    /* نسخة بلا صلاحية «كل الملفات»: الفحص التلقائي غير متاح (لا نطلب الإذن) */
    o.put("unsupported", !allFilesDeclared());
    call.resolve(o);
  }

  @PluginMethod
  public void requestAccess(PluginCall call) {
    try {
      if (Build.VERSION.SDK_INT >= 30) {
        try {
          Intent i = new Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION,
              Uri.parse("package:" + getContext().getPackageName()));
          getActivity().startActivity(i);
        } catch (Exception e) {
          getActivity().startActivity(new Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION));
        }
      } else {
        ActivityCompat.requestPermissions(getActivity(),
            new String[] {Manifest.permission.READ_EXTERNAL_STORAGE}, 7001);
      }
    } catch (Exception e) {
    }
    call.resolve();
  }

  private final java.util.concurrent.atomic.AtomicBoolean scanning = new java.util.concurrent.atomic.AtomicBoolean(false);

  @PluginMethod
  public void scan(PluginCall call) {
    if (!scanning.compareAndSet(false, true)) {
      call.reject("busy");
      return;
    }
    new Thread(() -> {
      JSArray arr = new JSArray();
      boolean ok = true;
      try {
        File root = Environment.getExternalStorageDirectory();
        walk(root, 0, arr, root);
      } catch (Throwable t) {
        ok = false;
      } finally {
        scanning.set(false);
      }
      /* فحص ناقص (استثناء/نفاد ذاكرة) لا يُرسَل كقائمة كاملة حتى لا تُحذف كتب موجودة من المكتبة */
      if (!ok) {
        call.reject("scan failed");
        return;
      }
      JSObject o = new JSObject();
      o.put("files", arr);
      call.resolve(o);
    }).start();
  }

  private void walk(File d, int depth, JSArray out, File root) {
    if (depth > 14 || out.length() >= 6000) return;
    File[] fs = d.listFiles();
    if (fs == null) return;
    for (File f : fs) {
      String n = f.getName();
      if (f.isDirectory()) {
        if (n.startsWith(".")) continue;
        if (d.equals(root) && n.equals("Android")) {
          File m = new File(f, "media");
          if (m.isDirectory()) walk(m, depth + 1, out, root);
          continue;
        }
        walk(f, depth + 1, out, root);
      } else if (n.toLowerCase(Locale.ROOT).endsWith(".pdf") && f.length() > 8) {
        JSObject o = new JSObject();
        o.put("path", f.getAbsolutePath());
        o.put("name", n);
        o.put("size", f.length());
        o.put("lm", f.lastModified());
        out.put(o);
      }
    }
  }

  private String nameOf(Uri u) {
    String n = null;
    if ("content".equals(u.getScheme())) {
      try (Cursor c = getContext().getContentResolver().query(u, null, null, null, null)) {
        if (c != null && c.moveToFirst()) {
          int i = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
          if (i >= 0) n = c.getString(i);
        }
      } catch (Exception e) {
      }
    }
    if (n == null || n.isEmpty()) {
      n = u.getLastPathSegment();
      if (n == null) n = "file";
      int k = n.lastIndexOf('/');
      if (k >= 0) n = n.substring(k + 1);
    }
    String mt = getContext().getContentResolver().getType(u);
    if (mt != null && mt.equals("application/pdf") && !n.toLowerCase(Locale.ROOT).endsWith(".pdf")) n += ".pdf";
    return n;
  }

  @PluginMethod
  public void getShared(PluginCall call) {
    new Thread(() -> {
      JSArray arr = new JSArray();
      List<Uri> l;
      synchronized (pending) {
        l = new ArrayList<>(pending);
        pending.clear();
      }
      File dir = new File(getContext().getCacheDir(), "shared");
      dir.mkdirs();
      File[] old = dir.listFiles();
      if (old != null) {
        for (File f : old) {
          if (System.currentTimeMillis() - f.lastModified() > 900000L) f.delete();
        }
      }
      for (Uri u : l) {
        File f = null;
        boolean done = false;
        try {
          String name = nameOf(u);
          f = new File(dir, System.currentTimeMillis() + "_" + name.replaceAll("[\\\\/:*?\"<>|]", "_"));
          try (InputStream in = getContext().getContentResolver().openInputStream(u);
               OutputStream out = new FileOutputStream(f)) {
            if (in == null) throw new java.io.IOException("no stream");
            byte[] b = new byte[131072];
            int r;
            while ((r = in.read(b)) != -1) out.write(b, 0, r);
          }
          JSObject o = new JSObject();
          o.put("path", f.getAbsolutePath());
          o.put("name", name);
          o.put("size", f.length());
          arr.put(o);
          done = true;
        } catch (Throwable e) {
        } finally {
          /* لا نترك ملفاً مؤقتاً ناقصاً في الكاش إن فشل النسخ */
          if (!done && f != null) f.delete();
        }
      }
      JSObject r = new JSObject();
      r.put("files", arr);
      call.resolve(r);
    }).start();
  }

  @PluginMethod
  public void googleSignIn(PluginCall call) {
    String cid = call.getString("clientId");
    if (cid == null || cid.isEmpty()) {
      call.reject("no clientId");
      return;
    }
    try {
      GetSignInWithGoogleOption opt = new GetSignInWithGoogleOption.Builder(cid).build();
      GetCredentialRequest req = new GetCredentialRequest.Builder().addCredentialOption(opt).build();
      CredentialManager cm = CredentialManager.create(getContext());
      cm.getCredentialAsync(getActivity(), req, new CancellationSignal(), ContextCompat.getMainExecutor(getContext()),
          new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
            @Override
            public void onResult(GetCredentialResponse res) {
              Credential c = res.getCredential();
              if (c instanceof CustomCredential
                  && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(c.getType())) {
                try {
                  GoogleIdTokenCredential g = GoogleIdTokenCredential.createFrom(((CustomCredential) c).getData());
                  JSObject o = new JSObject();
                  o.put("idToken", g.getIdToken());
                  o.put("email", g.getId());
                  o.put("name", g.getDisplayName());
                  call.resolve(o);
                } catch (Exception e) {
                  call.reject("parse: " + e.getMessage());
                }
              } else {
                call.reject("unexpected credential type");
              }
            }

            @Override
            public void onError(GetCredentialException e) {
              if (e instanceof GetCredentialCancellationException) call.reject("cancelled", "cancelled");
              else call.reject(e.getType() + ": " + e.getMessage(), "error");
            }
          });
    } catch (Throwable t) {
      call.reject("native: " + t.getMessage());
    }
  }

  @PluginMethod
  public void openNotifSettings(PluginCall call) {
    try {
      Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
      i.putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName());
      getActivity().startActivity(i);
    } catch (Exception e) {
    }
    call.resolve();
  }

  @PluginMethod
  public void exitApp(PluginCall call) {
    try {
      getActivity().finishAndRemoveTask();
    } catch (Exception e) {
      try {
        getActivity().finish();
      } catch (Exception e2) {
      }
    }
    call.resolve();
  }

  @PluginMethod
  public void minimize(PluginCall call) {
    try {
      getActivity().moveTaskToBack(true);
    } catch (Exception e) {
    }
    call.resolve();
  }

  /* ---------- ملء الشاشة وتدوير الشاشة ---------- */
  @PluginMethod
  public void immersive(PluginCall call) {
    final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
    getActivity().runOnUiThread(() -> {
      try {
        Window w = getActivity().getWindow();
        WindowInsetsControllerCompat ctl = WindowCompat.getInsetsController(w, w.getDecorView());
        if (on) {
          ctl.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
          ctl.hide(WindowInsetsCompat.Type.systemBars());
        } else {
          ctl.show(WindowInsetsCompat.Type.systemBars());
        }
      } catch (Throwable t) {
      }
      call.resolve();
    });
  }

  @PluginMethod
  public void orient(PluginCall call) {
    final String mode = call.getString("mode", "auto");
    getActivity().runOnUiThread(() -> {
      try {
        int o = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED;
        if ("landscape".equals(mode)) o = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
        else if ("portrait".equals(mode)) o = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT;
        getActivity().setRequestedOrientation(o);
      } catch (Throwable t) {
      }
      call.resolve();
    });
  }

  /* ---------- الإشعارات والمنبّهات الأصلية ---------- */
  static final String CH_ALARM = "qm_alarm";
  static final String CH_REMIND = "qm_remind";

  @PluginMethod
  public void notifState(PluginCall call) {
    Context c = getContext();
    boolean en = NotificationManagerCompat.from(c).areNotificationsEnabled();
    String st = "granted";
    if (!en) {
      boolean asked = c.getSharedPreferences("qm_prefs", Context.MODE_PRIVATE).getBoolean("notifAsked", false);
      st = (Build.VERSION.SDK_INT >= 33 && !asked) ? "prompt" : "denied";
    }
    JSObject o = new JSObject();
    o.put("state", st);
    call.resolve(o);
  }

  @PluginMethod
  public void requestNotif(PluginCall call) {
    try {
      getContext().getSharedPreferences("qm_prefs", Context.MODE_PRIVATE).edit().putBoolean("notifAsked", true).apply();
      if (Build.VERSION.SDK_INT >= 33) {
        ActivityCompat.requestPermissions(getActivity(), new String[] {"android.permission.POST_NOTIFICATIONS"}, 7002);
      }
    } catch (Exception e) {
    }
    call.resolve();
  }

  /* تشخيص كل ما يلزم لوصول الإشعارات والتطبيق مغلق */
  /* قراءة جزء من ملف على الجهاز (offset/length) بدل Range عبر خادم Capacitor الذي لا يقتطع الجسم فعلياً */
  @PluginMethod
  public void readRange(PluginCall call) {
    RandomAccessFile f = null;
    try {
      String p = call.getString("path");
      long off = call.getData().optLong("offset", 0);
      int len = call.getData().optInt("length", 262144);
      if (p == null || p.length() == 0 || len <= 0 || off < 0) {
        call.reject("bad args");
        return;
      }
      if (len > 4194304) len = 4194304;
      f = new RandomAccessFile(new File(p), "r");
      long size = f.length();
      JSObject o = new JSObject();
      o.put("size", size);
      if (off >= size) {
        o.put("data", "");
        call.resolve(o);
        return;
      }
      int n = (int) Math.min((long) len, size - off);
      byte[] buf = new byte[n];
      f.seek(off);
      int got = 0;
      while (got < n) {
        int r = f.read(buf, got, n - got);
        if (r < 0) break;
        got += r;
      }
      o.put("data", Base64.encodeToString(buf, 0, got, Base64.NO_WRAP));
      call.resolve(o);
    } catch (Exception e) {
      call.reject("read: " + e.getMessage());
    } finally {
      try {
        if (f != null) f.close();
      } catch (Exception x) {
      }
    }
  }

  /* ===== رسم PDF أصلي عبر PdfRenderer (بدون ضغط على خيط الواجهة) ===== */
  private static final Object qLock = new Object();
  private static int qRseq = 0; /* حلقة 24 ملفاً مؤقتاً لصور الصفحات (حد أقصى للكاش ≈ 24 صورة) */
  private static android.graphics.pdf.PdfRenderer qR = null;
  private static android.os.ParcelFileDescriptor qFd = null;
  private static String qPath = null;

  private static void qClose() {
    try { if (qR != null) qR.close(); } catch (Exception e) { }
    try { if (qFd != null) qFd.close(); } catch (Exception e) { }
    qR = null; qFd = null; qPath = null;
  }

  private static void qOpen(String p) throws Exception {
    if (qR != null && p.equals(qPath)) return;
    qClose();
    qFd = android.os.ParcelFileDescriptor.open(new File(p), android.os.ParcelFileDescriptor.MODE_READ_ONLY);
    qR = new android.graphics.pdf.PdfRenderer(qFd);
    qPath = p;
  }

  private File qDir() {
    File d = new File(getContext().getCacheDir(), "qpdf");
    if (!d.exists()) d.mkdirs();
    return d;
  }

  @PluginMethod
  public void pdfInfo(PluginCall call) {
    final String p = call.getString("path");
    if (p == null || p.length() == 0) { call.reject("bad args"); return; }
    new Thread(() -> {
      synchronized (qLock) {
        try {
          qOpen(p);
          JSObject o = new JSObject();
          o.put("pages", qR.getPageCount());
          call.resolve(o);
        } catch (Throwable e) {
          qClose();
          call.reject("info: " + e);
        }
      }
    }).start();
  }

  /* فتح أصلي أولاً: عدد الصفحات + أحجامها (بالنقاط، بعد التدوير) لنافذة صفحات from..from+count-1 (0-based) بنداء واحد.
     فشله (ملف محمي بكلمة سر/تالف) يعني أن الواجهة ترجع لطريقة الفتح القديمة عبر pdf.js */
  @PluginMethod
  public void pdfSizes(PluginCall call) {
    final String p = call.getString("path");
    final int from = call.getData().optInt("from", 0);
    final int cnt = call.getData().optInt("count", 1);
    if (p == null || p.length() == 0) { call.reject("bad args"); return; }
    new Thread(() -> {
      synchronized (qLock) {
        try {
          qOpen(p);
          int n = qR.getPageCount();
          int f = Math.max(0, Math.min(from, Math.max(0, n - 1)));
          int e = Math.min(n, f + Math.max(1, Math.min(cnt, 400)));
          JSONArray arr = new JSONArray();
          for (int i = f; i < e; i++) {
            android.graphics.pdf.PdfRenderer.Page pg = qR.openPage(i);
            try {
              JSONArray r = new JSONArray();
              r.put(pg.getWidth()); r.put(pg.getHeight());
              arr.put(r);
            } finally { pg.close(); }
          }
          JSObject o = new JSObject();
          o.put("pages", n); o.put("from", f); o.put("sizes", arr);
          call.resolve(o);
        } catch (Throwable e) {
          qClose();
          call.reject("sizes: " + e);
        }
      }
    }).start();
  }

  /* هل للكتاب المخزّن نسخة كاملة جاهزة بالكاش؟ (بلا أي تعديل على الملفات، بخلاف cacheBegin) */
  @PluginMethod
  public void cacheHas(PluginCall call) {
    try {
      String id = call.getString("id", "x").replaceAll("[^A-Za-z0-9_-]", "_");
      long want = call.getData().optLong("size", 0);
      File f = new File(qDir(), id + ".pdf");
      JSObject o = new JSObject();
      boolean ok = f.exists() && want > 0 && f.length() == want;
      if (ok) f.setLastModified(System.currentTimeMillis());
      o.put("ready", ok);
      if (ok) o.put("path", f.getAbsolutePath());
      call.resolve(o);
    } catch (Throwable e) {
      call.reject("cacheHas: " + e);
    }
  }

  /* page: 0-based. وضعان: width فقط (صفحة كاملة) أو tw/th/scale/ox/oy (بلاطة). scale = بكسل لكل نقطة PDF */
  @PluginMethod
  public void pdfRender(PluginCall call) {
    final String p = call.getString("path");
    final int pg = call.getData().optInt("page", 0);
    final double width = call.getData().optDouble("width", 0);
    final int tw = call.getData().optInt("tw", 0);
    final int th = call.getData().optInt("th", 0);
    final double sc = call.getData().optDouble("scale", 0);
    final double ox = call.getData().optDouble("ox", 0);
    final double oy = call.getData().optDouble("oy", 0);
    final int qual = call.getData().optInt("q", 88);
    final boolean asFile = call.getData().optBoolean("file", false);
    if (p == null || p.length() == 0) { call.reject("bad args"); return; }
    new Thread(() -> {
      synchronized (qLock) {
        android.graphics.pdf.PdfRenderer.Page page = null;
        android.graphics.Bitmap b = null;
        try {
          qOpen(p);
          if (pg < 0 || pg >= qR.getPageCount()) { call.reject("page range"); return; }
          page = qR.openPage(pg);
          int pw = page.getWidth(), ph = page.getHeight();
          int w, h;
          android.graphics.Matrix m = new android.graphics.Matrix();
          if (tw > 0 && th > 0 && sc > 0) {
            w = tw; h = th;
            m.postScale((float) sc, (float) sc);
            m.postTranslate((float) ox, (float) oy);
          } else {
            double k = width > 0 ? width / pw : 1.0;
            w = Math.max(1, (int) Math.round(pw * k));
            h = Math.max(1, (int) Math.round(ph * k));
            m.postScale((float) k, (float) k);
          }
          if ((long) w * h > 9000000L) { call.reject("too big"); return; }
          b = android.graphics.Bitmap.createBitmap(w, h, android.graphics.Bitmap.Config.ARGB_8888);
          b.eraseColor(android.graphics.Color.WHITE);
          page.render(b, null, m, android.graphics.pdf.PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
          JSObject o = new JSObject();
          if (asFile) {
            /* بدل base64 عبر الجسر: ملف JPEG مؤقت يقرأه الويب برابط (convertFileSrc)؛ حلقة من 24 اسماً فقط فلا ينمو الكاش */
            File rd = new File(getContext().getCacheDir(), "qrend");
            if (!rd.exists()) rd.mkdirs();
            qRseq = (qRseq + 1) % 24;
            File out = new File(rd, "r" + qRseq + ".jpg");
            FileOutputStream fo = new FileOutputStream(out, false);
            try { b.compress(android.graphics.Bitmap.CompressFormat.JPEG, Math.max(40, Math.min(95, qual)), fo); } finally { fo.close(); }
            o.put("path", out.getAbsolutePath());
          } else {
            java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream(Math.max(4096, w * h / 6));
            b.compress(android.graphics.Bitmap.CompressFormat.JPEG, Math.max(40, Math.min(95, qual)), bo);
            o.put("data", Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP));
          }
          o.put("w", w); o.put("h", h); o.put("pw", pw); o.put("ph", ph);
          call.resolve(o);
        } catch (Throwable e) {
          call.reject("render: " + e);
        } finally {
          try { if (page != null) page.close(); } catch (Throwable x) { }
          try { if (b != null) b.recycle(); } catch (Throwable x) { }
        }
      }
    }).start();
  }

  /* نسخ ملف مخزّن (blob) إلى الكاش على دفعات: cacheBegin → cacheAppend* */
  @PluginMethod
  public void cacheBegin(PluginCall call) {
    try {
      String id = call.getString("id", "x").replaceAll("[^A-Za-z0-9_-]", "_");
      long want = call.getData().optLong("size", 0);
      File d = qDir();
      File f = new File(d, id + ".pdf");
      JSObject o = new JSObject();
      if (f.exists() && want > 0 && f.length() == want) {
        f.setLastModified(System.currentTimeMillis());
        o.put("path", f.getAbsolutePath()); o.put("ready", true);
        call.resolve(o); return;
      }
      File[] all = d.listFiles();
      if (all != null) {
        long tot = 0;
        java.util.Arrays.sort(all, (a, c) -> Long.compare(c.lastModified(), a.lastModified()));
        for (File x : all) {
          tot += x.length();
          if (tot > 300L * 1048576L && !x.equals(f)) x.delete();
        }
      }
      synchronized (qLock) { if (qPath != null && qPath.equals(f.getAbsolutePath())) qClose(); }
      new FileOutputStream(f, false).close();
      o.put("path", f.getAbsolutePath()); o.put("ready", false);
      call.resolve(o);
    } catch (Throwable e) {
      call.reject("cacheBegin: " + e);
    }
  }

  @PluginMethod
  public void cacheAppend(PluginCall call) {
    try {
      String p = call.getString("path");
      String data = call.getString("data");
      if (p == null || data == null || !p.startsWith(qDir().getAbsolutePath())) { call.reject("bad args"); return; }
      byte[] bytes = Base64.decode(data, Base64.DEFAULT);
      FileOutputStream fo = new FileOutputStream(new File(p), true);
      try { fo.write(bytes); } finally { fo.close(); }
      call.resolve();
    } catch (Throwable e) {
      call.reject("cacheAppend: " + e);
    }
  }

  /* طباعة / حفظ PDF: WebView مخفي يحمّل الـHTML ثم نافذة الطباعة الأصلية (فيها «حفظ كـ PDF») */
  private static WebView qPrintWv;
  @PluginMethod
  public void printHtml(final PluginCall call) {
    final String html = call.getString("html", "");
    final String name = call.getString("name", "document");
    final android.app.Activity act = getActivity();
    if (act == null) { call.reject("no activity"); return; }
    act.runOnUiThread(new Runnable() { public void run() {
      try {
        final WebView w = new WebView(act);
        qPrintWv = w;
        w.setWebViewClient(new WebViewClient() {
          @Override public void onPageFinished(WebView v, String u) {
            try {
              PrintManager pm = (PrintManager) act.getSystemService(Context.PRINT_SERVICE);
              PrintDocumentAdapter ad = v.createPrintDocumentAdapter(name);
              pm.print(name, ad, new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
              call.resolve();
            } catch (Throwable t) { call.reject(String.valueOf(t)); }
          }
        });
        w.loadDataWithBaseURL("https://localhost/", html, "text/html", "utf-8", null);
      } catch (Throwable t) { call.reject(String.valueOf(t)); }
    }});
  }

  /* مشاركة ملف عبر قائمة المشاركة الأصلية (FileProvider): path = مسار ملف على الجهاز أو في الكاش */
  @PluginMethod
  public void shareFile(PluginCall call) {
    final String p = call.getString("path");
    final String name = call.getString("name", "file.pdf");
    final String mime = call.getString("mime", "application/pdf");
    if (p == null || p.length() == 0) { call.reject("bad args"); return; }
    try {
      java.io.File src = new java.io.File(p);
      if (!src.exists()) { call.reject("missing"); return; }
      java.io.File dir = new java.io.File(getContext().getCacheDir(), "qshare");
      if (!dir.exists()) dir.mkdirs();
      java.io.File[] old = dir.listFiles();
      if (old != null) for (java.io.File o : old) o.delete();
      String safe = name.replaceAll("[\\\\/:*?\"<>|]", "_");
      if (safe.length() == 0) safe = "file.pdf";
      java.io.File dst = new java.io.File(dir, safe);
      java.io.InputStream in = new java.io.FileInputStream(src);
      java.io.FileOutputStream out = new java.io.FileOutputStream(dst, false);
      try {
        byte[] buf = new byte[65536];
        int r;
        while ((r = in.read(buf)) > 0) out.write(buf, 0, r);
      } finally { in.close(); out.close(); }
      final Uri uri = androidx.core.content.FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", dst);
      final Intent it = new Intent(Intent.ACTION_SEND);
      it.setType(mime);
      it.putExtra(Intent.EXTRA_STREAM, uri);
      it.putExtra(Intent.EXTRA_SUBJECT, name);
      it.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
      final Intent ch = Intent.createChooser(it, name);
      getActivity().runOnUiThread(() -> {
        try { getActivity().startActivity(ch); call.resolve(); }
        catch (Throwable e) { call.reject("share: " + e); }
      });
    } catch (Throwable e) {
      call.reject("share: " + e);
    }
  }

  /* مشاركة عدة ملفات دفعة واحدة: files = [{path,name,mime}] (المسارات ملفات على الجهاز أو في الكاش) */
  @PluginMethod
  public void shareFiles(PluginCall call) {
    try {
      JSArray arr = call.getArray("files");
      if (arr == null || arr.length() == 0) { call.reject("bad args"); return; }
      java.io.File dir = new java.io.File(getContext().getCacheDir(), "qshare");
      if (!dir.exists()) dir.mkdirs();
      java.io.File[] old = dir.listFiles();
      if (old != null) for (java.io.File o : old) o.delete();
      final java.util.ArrayList<Uri> uris = new java.util.ArrayList<Uri>();
      java.util.HashSet<String> used = new java.util.HashSet<String>();
      String mime0 = null;
      boolean same = true;
      for (int i = 0; i < arr.length(); i++) {
        JSONObject o = arr.getJSONObject(i);
        String p = o.optString("path", "");
        String name = o.optString("name", "file");
        String mime = o.optString("mime", "application/octet-stream");
        if (p.length() == 0) continue;
        java.io.File src = new java.io.File(p);
        if (!src.exists()) continue;
        String safe = name.replaceAll("[\\\\/:*?\"<>|]", "_");
        if (safe.length() == 0) safe = "file";
        String base = safe, ext = "";
        int dot = safe.lastIndexOf('.');
        if (dot > 0) { base = safe.substring(0, dot); ext = safe.substring(dot); }
        int n = 1;
        while (!used.add(safe.toLowerCase())) { n++; safe = base + " (" + n + ")" + ext; }
        java.io.File dst = new java.io.File(dir, safe);
        java.io.InputStream in = new java.io.FileInputStream(src);
        java.io.FileOutputStream out = new java.io.FileOutputStream(dst, false);
        try {
          byte[] buf = new byte[65536];
          int r;
          while ((r = in.read(buf)) > 0) out.write(buf, 0, r);
        } finally { in.close(); out.close(); }
        uris.add(androidx.core.content.FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", dst));
        if (mime0 == null) mime0 = mime; else if (!mime0.equals(mime)) same = false;
      }
      if (uris.isEmpty()) { call.reject("missing"); return; }
      final Intent it = new Intent(uris.size() == 1 ? Intent.ACTION_SEND : Intent.ACTION_SEND_MULTIPLE);
      it.setType(same && mime0 != null ? mime0 : "*/*");
      if (uris.size() == 1) it.putExtra(Intent.EXTRA_STREAM, uris.get(0));
      else it.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
      it.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
      final Intent ch = Intent.createChooser(it, "share");
      getActivity().runOnUiThread(() -> {
        try { getActivity().startActivity(ch); call.resolve(); }
        catch (Throwable e) { call.reject("share: " + e); }
      });
    } catch (Throwable e) {
      call.reject("share: " + e);
    }
  }

  /* حفظ نسخة من ملف في مجلد التنزيلات (Downloads) عبر MediaStore — أندرويد 10 وما فوق بلا صلاحيات */
  @PluginMethod
  public void saveFile(PluginCall call) {
    final String p = call.getString("path");
    final String name = call.getString("name", "file");
    final String mime = call.getString("mime", "application/octet-stream");
    if (p == null || p.length() == 0) { call.reject("bad args"); return; }
    if (Build.VERSION.SDK_INT < 29) { call.reject("legacy"); return; }
    Uri u = null;
    android.content.ContentResolver cr = getContext().getContentResolver();
    try {
      java.io.File src = new java.io.File(p);
      if (!src.exists()) { call.reject("missing"); return; }
      String safe = name.replaceAll("[\\\\/:*?\"<>|]", "_");
      if (safe.length() == 0) safe = "file";
      android.content.ContentValues cv = new android.content.ContentValues();
      cv.put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, safe);
      cv.put(android.provider.MediaStore.MediaColumns.MIME_TYPE, mime);
      cv.put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
      cv.put(android.provider.MediaStore.MediaColumns.IS_PENDING, 1);
      u = cr.insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
      if (u == null) { call.reject("insert"); return; }
      java.io.InputStream in = new java.io.FileInputStream(src);
      java.io.OutputStream out = cr.openOutputStream(u);
      if (out == null) { in.close(); throw new java.io.IOException("no stream"); }
      try {
        byte[] buf = new byte[65536];
        int r;
        while ((r = in.read(buf)) > 0) out.write(buf, 0, r);
        out.flush();
      } finally { in.close(); out.close(); }
      android.content.ContentValues done = new android.content.ContentValues();
      done.put(android.provider.MediaStore.MediaColumns.IS_PENDING, 0);
      cr.update(u, done, null, null);
      String shown = safe;
      Cursor c = null;
      try {
        c = cr.query(u, new String[]{ android.provider.MediaStore.MediaColumns.DISPLAY_NAME }, null, null, null);
        if (c != null && c.moveToFirst()) shown = c.getString(0);
      } catch (Throwable ignore) {
      } finally { if (c != null) c.close(); }
      JSObject res = new JSObject();
      res.put("name", shown);
      call.resolve(res);
    } catch (Throwable e) {
      if (u != null) { try { cr.delete(u, null, null); } catch (Throwable ignore) {} }
      call.reject("save: " + e);
    }
  }

  /* شعار التطبيق كصورة كبيرة في الإشعار (الأيقونة الصغيرة يفرض أندرويد أن تكون صورة ظلّية أحادية اللون) */
  private static android.graphics.Bitmap appIcon(Context c) {
    try {
      int id = c.getResources().getIdentifier("ic_launcher", "mipmap", c.getPackageName());
      if (id == 0) return null;
      android.graphics.drawable.Drawable d = ContextCompat.getDrawable(c, id);
      if (d == null) return null;
      if (d instanceof android.graphics.drawable.BitmapDrawable) {
        android.graphics.Bitmap b = ((android.graphics.drawable.BitmapDrawable) d).getBitmap();
        return b == null ? null : android.graphics.Bitmap.createScaledBitmap(b, 192, 192, true);
      }
      android.graphics.Bitmap b = android.graphics.Bitmap.createBitmap(192, 192, android.graphics.Bitmap.Config.ARGB_8888);
      android.graphics.Canvas cv = new android.graphics.Canvas(b);
      d.setBounds(0, 0, 192, 192);
      d.draw(cv);
      return b;
    } catch (Throwable e) {
      return null;
    }
  }

  /** يحفظ ما يعرضه ودجت «وِرد اليوم» ثم يحدّثه. */
  @PluginMethod
  public void setWidget(PluginCall call) {
    try {
      Context c = getContext();
      JSArray l = call.getArray("l");
      c.getSharedPreferences("qm_widget", Context.MODE_PRIVATE)
          .edit()
          .putString("t", call.getString("t", ""))
          .putString("s", call.getString("s", ""))
          .putInt("p", call.getInt("p", 0))
          .putString("l", l == null ? "[]" : l.toString())
          .putString("d", call.getString("d", ""))
          .putString("x", call.getString("x", "{}"))
          .apply();
      WidgetProvider.updateAll(c);
      WKBase.updateAll(c);
      call.resolve();
    } catch (Throwable e) {
      call.reject("widget");
    }
  }

  /** يسلّم للتطبيق ضغطات الودجت المخزّنة (مرة واحدة) والصفحة التي طلبها الودجت. */
  @PluginMethod
  public void takeWidgetActions(PluginCall call) {
    try {
      Context c = getContext();
      JSONArray q;
      String go;
      synchronized (WK_LOCK) {
        q = wkQueue(c);
        go = wkGo;
        wkGo = "";
        wkPrefs(c).edit().putString("q", "[]").commit();
      }
      JSObject o = new JSObject();
      o.put("a", q);
      o.put("go", go);
      call.resolve(o);
    } catch (Throwable e) {
      call.reject("widget");
    }
  }

  @PluginMethod
  public void diag(PluginCall call) {
    try {
      Context c = getContext();
      JSObject o = new JSObject();
      o.put("notif", NotificationManagerCompat.from(c).areNotificationsEnabled());
      boolean chOk = true;
      if (Build.VERSION.SDK_INT >= 26) {
        channels(c);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        String[] ids = {CH_ALARM, CH_REMIND};
        for (String id : ids) {
          NotificationChannel ch = nm.getNotificationChannel(id);
          if (ch == null || ch.getImportance() == NotificationManager.IMPORTANCE_NONE) chOk = false;
        }
      }
      o.put("channels", chOk);
      boolean exact = true;
      if (Build.VERSION.SDK_INT >= 31) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        exact = am.canScheduleExactAlarms();
      }
      o.put("exact", exact);
      boolean ign = true;
      if (Build.VERSION.SDK_INT >= 23) {
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        ign = pm.isIgnoringBatteryOptimizations(c.getPackageName());
      }
      o.put("battery", ign);
      o.put("away", true);
      o.put("widget", true);
      o.put("widget2", true);
      o.put("brand", Build.MANUFACTURER == null ? "" : Build.MANUFACTURER);
      JSONArray a = loadItems(c);
      long now = System.currentTimeMillis(), next = 0;
      int cnt = 0;
      for (int i = 0; i < a.length(); i++) {
        JSONObject it = a.optJSONObject(i);
        if (it == null || "away".equals(it.optString("kind"))) continue;
        cnt++;
        long t = nextTime(it, now);
        if (t > 0 && (next == 0 || t < next)) next = t;
      }
      o.put("count", cnt);
      o.put("next", next);
      call.resolve(o);
    } catch (Exception e) {
      call.reject("diag: " + e.getMessage());
    }
  }

  @PluginMethod
  public void requestExact(PluginCall call) {
    try {
      if (Build.VERSION.SDK_INT >= 31) {
        getActivity().startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
            Uri.parse("package:" + getContext().getPackageName())));
      }
    } catch (Exception e) {
    }
    call.resolve();
  }

  /* إشعار تجريبي: delay بالثواني (0 = فوراً). يمرّ عبر المنبّه الحقيقي نفسه عند delay > 0 */
  @PluginMethod
  public void testNotify(PluginCall call) {
    try {
      Context c = getContext();
      int delay = call.getInt("delay", 0);
      JSONObject it = new JSONObject();
      it.put("id", 990000 + (int) ((System.currentTimeMillis() / 1000L) % 9000L));
      it.put("kind", "remind");
      it.put("title", "✅ تجربة الإشعار");
      it.put("body", delay > 0 ? "وصل هذا الإشعار والتطبيق مغلق" : "الإشعارات تعمل");
      it.put("once", true);
      it.put("snz", 1);
      it.put("at", System.currentTimeMillis() + delay * 1000L);
      if (delay <= 0) {
        show(c, it);
      } else {
        JSONArray a = loadItems(c);
        a.put(it);
        store(c, a);
        arm(c, it);
      }
      call.resolve();
    } catch (Exception e) {
      call.reject("test: " + e.getMessage());
    }
  }

  @PluginMethod
  public void batteryState(PluginCall call) {
    boolean ign = true;
    try {
      if (Build.VERSION.SDK_INT >= 23) {
        PowerManager pm = (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
        ign = pm.isIgnoringBatteryOptimizations(getContext().getPackageName());
      }
    } catch (Exception e) {
    }
    JSObject o = new JSObject();
    o.put("ignoring", ign);
    call.resolve(o);
  }

  @PluginMethod
  public void batteryOpen(PluginCall call) {
    try {
      Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
          Uri.parse("package:" + getContext().getPackageName()));
      getActivity().startActivity(i);
    } catch (Exception e) {
      try {
        getActivity().startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
      } catch (Exception e2) {
      }
    }
    call.resolve();
  }

  @PluginMethod
  public void setSchedule(PluginCall call) {
    try {
      Context c = getContext();
      JSArray items = call.getArray("items");
      long now = System.currentTimeMillis();
      JSONArray old = loadItems(c);
      JSONArray keep = new JSONArray();
      for (int i = 0; i < old.length(); i++) {
        JSONObject o = old.optJSONObject(i);
        if (o == null) continue;
        if (o.optInt("snz") == 1 && o.optLong("at") > now) keep.put(o);
        else disarm(c, o.optInt("id"));
      }
      JSONArray all = new JSONArray();
      if (items != null) {
        for (int i = 0; i < items.length(); i++) all.put(items.getJSONObject(i));
      }
      for (int i = 0; i < keep.length(); i++) all.put(keep.getJSONObject(i));
      store(c, all);
      for (int i = 0; i < all.length(); i++) arm(c, all.getJSONObject(i));
      call.resolve();
    } catch (Exception e) {
      call.reject("schedule: " + e.getMessage());
    }
  }

  static SharedPreferences sp(Context c) {
    return c.getSharedPreferences("qm_alarms", Context.MODE_PRIVATE);
  }

  static JSONArray loadItems(Context c) {
    try {
      return new JSONArray(sp(c).getString("items", "[]"));
    } catch (Exception e) {
      return new JSONArray();
    }
  }

  static void store(Context c, JSONArray a) {
    sp(c).edit().putString("items", a.toString()).apply();
  }

  static PendingIntent opPi(Context c, int id) {
    Intent i = new Intent(c, AlarmReceiver.class).setAction("qm.fire." + id).putExtra("id", id);
    return PendingIntent.getBroadcast(c, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  static PendingIntent showPi(Context c) {
    Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  static long nextWeekly(int wd, int h, int m, long after) {
    Calendar c = Calendar.getInstance();
    c.setTimeInMillis(after);
    c.set(Calendar.HOUR_OF_DAY, h);
    c.set(Calendar.MINUTE, m);
    c.set(Calendar.SECOND, 0);
    c.set(Calendar.MILLISECOND, 0);
    int cur = c.get(Calendar.DAY_OF_WEEK);
    c.add(Calendar.DAY_OF_MONTH, (wd - cur + 7) % 7);
    if (c.getTimeInMillis() <= after) c.add(Calendar.DAY_OF_MONTH, 7);
    return c.getTimeInMillis();
  }

  static long nextTime(JSONObject it, long after) {
    if (it.optBoolean("once")) {
      long at = it.optLong("at", 0);
      return at > after ? at : 0;
    }
    return nextWeekly(it.optInt("wd", 1), it.optInt("h", 0), it.optInt("m", 0), after);
  }

  static void arm(Context c, JSONObject it) {
    try {
      long t = nextTime(it, System.currentTimeMillis());
      if (t <= 0) return;
      AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      if ("away".equals(it.optString("kind"))) {
        /* إشعار «افتقدناك»: غير دقيق عمداً كي لا تظهر أيقونة المنبّه في شريط الحالة طوال اليوم */
        if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
        else am.set(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
        return;
      }
      if ("daily".equals(it.optString("kind"))) {
        /* إشعار يومي للتذكيرات: دقيق بلا أيقونة منبّه دائمة في شريط الحالة */
        if (Build.VERSION.SDK_INT >= 23) {
          try {
            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
          } catch (SecurityException se) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
          }
        } else {
          am.set(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
        }
        return;
      }
      try {
        am.setAlarmClock(new AlarmManager.AlarmClockInfo(t, showPi(c)), opPi(c, it.getInt("id")));
      } catch (SecurityException se) {
        /* بلا إذن المنبّهات الدقيقة: نرجع لمنبّه يعمل حتى في وضع السكون (قد يتأخر دقائق) بدل ألّا يُجدوَل شيء */
        if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
        else am.set(AlarmManager.RTC_WAKEUP, t, opPi(c, it.getInt("id")));
      }
    } catch (Exception e) {
    }
  }

  static void disarm(Context c, int id) {
    try {
      AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      am.cancel(opPi(c, id));
    } catch (Exception e) {
    }
  }

  static void channels(Context c) {
    if (Build.VERSION.SDK_INT < 26) return;
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    AudioAttributes al = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM)
        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
    NotificationChannel a = new NotificationChannel(CH_ALARM, "المنبّهات", NotificationManager.IMPORTANCE_HIGH);
    a.setDescription("منبّهات الحفظ والمراجعة");
    a.setSound(Settings.System.DEFAULT_ALARM_ALERT_URI, al);
    a.enableVibration(true);
    a.setVibrationPattern(new long[] {0, 500, 250, 500, 250, 800});
    a.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
    nm.createNotificationChannel(a);
    AudioAttributes no = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION)
        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
    NotificationChannel r = new NotificationChannel(CH_REMIND, "التذكيرات والمؤقتات", NotificationManager.IMPORTANCE_HIGH);
    r.setDescription("التذكيرات وانتهاء المؤقتات");
    r.setSound(Settings.System.DEFAULT_NOTIFICATION_URI, no);
    r.enableVibration(true);
    r.setVibrationPattern(new long[] {0, 350, 200, 350});
    r.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
    nm.createNotificationChannel(r);
  }

  static void show(Context c, JSONObject it) {
    try {
      channels(c);
      int id = it.optInt("id");
      String kind = it.optString("kind", "remind");
      String title = it.optString("title", "تنبيه");
      String body = it.optString("body", "");
      boolean alarm = "alarm".equals(kind);
      Intent open = new Intent(c, MainActivity.class)
          .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
      PendingIntent content = PendingIntent.getActivity(c, id, open,
          PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
      int icon = c.getResources().getIdentifier("ic_stat_qm", "drawable", c.getPackageName());
      if (icon == 0) icon = android.R.drawable.ic_dialog_info;
      NotificationCompat.Builder b = new NotificationCompat.Builder(c, alarm ? CH_ALARM : CH_REMIND)
          .setSmallIcon(icon)
          .setColor(0xFF7A1B3E)
          .setLargeIcon(appIcon(c))
          .setContentTitle(title)
          .setContentText(body)
          .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
          .setPriority(NotificationCompat.PRIORITY_MAX)
          .setCategory(alarm ? NotificationCompat.CATEGORY_ALARM : NotificationCompat.CATEGORY_REMINDER)
          .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
          .setDefaults(NotificationCompat.DEFAULT_ALL)
          .setAutoCancel(true)
          .setShowWhen(true)
          .setWhen(System.currentTimeMillis())
          .setContentIntent(content);
      if (!"timer".equals(kind) && !"away".equals(kind) && !"daily".equals(kind)) {
        Intent sn = new Intent(c, SnoozeReceiver.class).setAction("qm.snooze." + id).putExtra("id", id)
            .putExtra("kind", kind).putExtra("title", title).putExtra("body", body);
        Intent dm = new Intent(c, SnoozeReceiver.class).setAction("qm.dismiss." + id).putExtra("id", id);
        b.addAction(0, "تأجيل 10 دقائق", PendingIntent.getBroadcast(c, 100000 + id, sn,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        b.addAction(0, "إيقاف", PendingIntent.getBroadcast(c, 200000 + id, dm,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
      }
      NotificationManagerCompat.from(c).notify(id, b.build());
    } catch (Throwable t) {
    }
  }

  /** ودجت الشاشة الرئيسية «وِرد اليوم»: يقرأ من SharedPreferences فقط، ولا يحتاج شبكة. */
  public static class WidgetProvider extends android.appwidget.AppWidgetProvider {
    @Override
    public void onUpdate(Context c, android.appwidget.AppWidgetManager m, int[] ids) {
      for (int id : ids) {
        try {
          m.updateAppWidget(id, build(c));
        } catch (Throwable t) {
        }
      }
    }

    static void updateAll(Context c) {
      try {
        android.appwidget.AppWidgetManager m = android.appwidget.AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new android.content.ComponentName(c, WidgetProvider.class));
        if (ids == null || ids.length == 0) return;
        m.updateAppWidget(ids, build(c));
      } catch (Throwable t) {
      }
    }

    static String today() {
      Calendar k = Calendar.getInstance();
      return String.format(
          java.util.Locale.US,
          "%04d-%02d-%02d",
          k.get(Calendar.YEAR),
          k.get(Calendar.MONTH) + 1,
          k.get(Calendar.DAY_OF_MONTH));
    }

    static int rid(Context c, String name, String type) {
      return c.getResources().getIdentifier(name, type, c.getPackageName());
    }

    static android.widget.RemoteViews build(Context c) {
      String pk = c.getPackageName();
      android.widget.RemoteViews rv = new android.widget.RemoteViews(pk, rid(c, "qm_widget", "layout"));
      SharedPreferences sp = c.getSharedPreferences("qm_widget", Context.MODE_PRIVATE);
      boolean fresh = today().equals(sp.getString("d", ""));
      String title = sp.getString("t", "");
      if (title.length() == 0) title = "وِرد اليوم";
      String sub = fresh ? sp.getString("s", "") : "افتح التطبيق لتحديث مهام اليوم";
      if (sub.length() == 0) sub = "افتح التطبيق لتحديث مهام اليوم";
      rv.setTextViewText(rid(c, "qmw_title", "id"), title);
      rv.setTextViewText(rid(c, "qmw_sub", "id"), sub);
      rv.setProgressBar(rid(c, "qmw_bar", "id"), 100, fresh ? sp.getInt("p", 0) : 0, false);
      JSONArray ls = new JSONArray();
      if (fresh) {
        try {
          ls = new JSONArray(sp.getString("l", "[]"));
        } catch (Throwable t) {
        }
      }
      String[] names = {"qmw_l1", "qmw_l2", "qmw_l3"};
      for (int i = 0; i < names.length; i++) {
        int vid = rid(c, names[i], "id");
        String tx = i < ls.length() ? ls.optString(i, "") : "";
        if (tx.length() == 0) {
          rv.setViewVisibility(vid, android.view.View.GONE);
        } else {
          rv.setViewVisibility(vid, android.view.View.VISIBLE);
          rv.setTextViewText(vid, "• " + tx);
        }
      }
      Intent li = c.getPackageManager().getLaunchIntentForPackage(pk);
      if (li != null) {
        int fl = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) fl |= PendingIntent.FLAG_IMMUTABLE;
        rv.setOnClickPendingIntent(rid(c, "qmw_root", "id"), PendingIntent.getActivity(c, 7001, li, fl));
      }
      return rv;
    }
  }

  // ===== WK-BEGIN: ودجت المهام • متابعة الصلاة • التذكيرات =====
  /** قفل واحد لطابور الضغطات (الودجت يكتب والتطبيق يقرأ). */
  static final Object WK_LOCK = new Object();
  /** الصفحة التي طلبها الودجت عند فتح التطبيق (تُسلَّم مرة واحدة). */
  static volatile String wkGo = "";

  static SharedPreferences wkPrefs(Context c) {
    return c.getSharedPreferences("qm_widget", Context.MODE_PRIVATE);
  }

  static JSONArray wkQueue(Context c) {
    try {
      return new JSONArray(wkPrefs(c).getString("q", "[]"));
    } catch (Throwable t) {
      return new JSONArray();
    }
  }

  static JSONObject wkData(Context c) {
    try {
      return new JSONObject(wkPrefs(c).getString("x", "{}"));
    } catch (Throwable t) {
      return new JSONObject();
    }
  }

  /** الودجت الثلاثة تقرأ من SharedPreferences فقط (لقطة بيانات + طابور ضغطات)، بلا شبكة. */
  public abstract static class WKBase extends android.appwidget.AppWidgetProvider {
    // «rb» يجب أن يبقى الأخير (الاحتياطي في open())؛ «rd» = متابعة آخر كتاب.
    static final String[] TABS = {"home", "td", "td+", "pr", "re", "wr", "kh", "hp", "rv", "gl", "rd", "rb"};

    @Override
    public void onUpdate(Context c, android.appwidget.AppWidgetManager m, int[] ids) {
      for (int id : ids) refresh(c, m, id, getClass());
    }

    @Override
    public void onAppWidgetOptionsChanged(
        Context c, android.appwidget.AppWidgetManager m, int id, android.os.Bundle o) {
      refresh(c, m, id, getClass());
    }

    static int height(android.appwidget.AppWidgetManager m, int id) {
      try {
        android.os.Bundle o = m.getAppWidgetOptions(id);
        int h = o == null ? 0 : o.getInt(android.appwidget.AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
        return h > 0 ? h : 160;
      } catch (Throwable t) {
        return 160;
      }
    }

    static void refresh(Context c, android.appwidget.AppWidgetManager m, int id, Class<?> k) {
      try {
        int h = height(m, id);
        android.widget.RemoteViews rv = null;
        if (k == TaskWidget.class) rv = TaskWidget.build(c, h);
        else if (k == PrayerWidget.class) rv = PrayerWidget.build(c, h);
        else if (k == RemindWidget.class) rv = RemindWidget.build(c, h);
        else if (k == ReadWidget.class) rv = ReadWidget.build(c, h);
        if (rv != null) m.updateAppWidget(id, rv);
      } catch (Throwable t) {
      }
    }

    static void updateAll(Context c) {
      try {
        android.appwidget.AppWidgetManager m = android.appwidget.AppWidgetManager.getInstance(c);
        Class<?>[] ks = {TaskWidget.class, PrayerWidget.class, RemindWidget.class, ReadWidget.class};
        for (Class<?> k : ks) {
          int[] ids = m.getAppWidgetIds(new android.content.ComponentName(c, k));
          if (ids == null) continue;
          for (int id : ids) refresh(c, m, id, k);
        }
      } catch (Throwable t) {
      }
    }

    static int rid(Context c, String name, String type) {
      return WidgetProvider.rid(c, name, type);
    }

    /** لون الثيم من التطبيق (#rrggbb) أو لوناً افتراضياً. */
    static int col(JSONObject th, String k, int def) {
      try {
        String s = th == null ? "" : th.optString(k, "");
        if (s.length() == 7 && s.charAt(0) == '#') return android.graphics.Color.parseColor(s);
      } catch (Throwable t) {
      }
      return def;
    }

    static void card(Context c, android.widget.RemoteViews rv, JSONObject th) {
      rv.setInt(rid(c, "qmx_bg", "id"), "setColorFilter", col(th, "bg", 0xFFFFFFFF));
      rv.setInt(rid(c, "qmx_bd", "id"), "setColorFilter", col(th, "bd", 0xFFDFE2F0));
    }

    static void txt(Context c, android.widget.RemoteViews rv, String id, String s, int color) {
      int v = rid(c, id, "id");
      rv.setTextViewText(v, s);
      rv.setTextColor(v, color);
    }

    static void ico(Context c, android.widget.RemoteViews rv, String id, String drawable, int color) {
      int v = rid(c, id, "id");
      int d = rid(c, drawable, "drawable");
      if (d != 0) rv.setImageViewResource(v, d);
      rv.setInt(v, "setColorFilter", color);
    }

    static void show(Context c, android.widget.RemoteViews rv, String id, boolean on) {
      rv.setViewVisibility(rid(c, id, "id"), on ? android.view.View.VISIBLE : android.view.View.GONE);
    }

    static void tap(Context c, android.widget.RemoteViews rv, String id, PendingIntent pi) {
      if (pi != null) rv.setOnClickPendingIntent(rid(c, id, "id"), pi);
    }

    static int piFlags() {
      int fl = PendingIntent.FLAG_UPDATE_CURRENT;
      if (Build.VERSION.SDK_INT >= 23) fl |= PendingIntent.FLAG_IMMUTABLE;
      return fl;
    }

    /** يفتح التطبيق على صفحة معيّنة (qm_go). نية صريحة بإجراء خاص كي تصل onNewIntent دائماً. */
    static PendingIntent open(Context c, String tab) {
      try {
        Intent li = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (li == null || li.getComponent() == null) return null;
        int ix = -1;
        for (int i = 0; i < TABS.length; i++) if (TABS[i].equals(tab)) ix = i;
        if (ix < 0) {
          tab = "rb";
          ix = TABS.length - 1;
        }
        Intent in = new Intent("qm.widget.open");
        in.setComponent(li.getComponent());
        in.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        in.putExtra("qm_go", tab);
        return PendingIntent.getActivity(c, 7100 + ix, in, piFlags());
      } catch (Throwable t) {
        return null;
      }
    }

    /** ضغطة تُخزَّن في الطابور بلا فتح التطبيق (إنجاز مهمة / تسجيل صلاة). */
    static PendingIntent act(Context c, String k, String a, String b) {
      try {
        Intent in = new Intent(c, WKActReceiver.class);
        in.setAction("qm.widget.act");
        in.setData(Uri.parse("qm://act/" + k + "/" + a + "/" + b));
        in.putExtra("k", k);
        in.putExtra("a", a);
        in.putExtra("b", b);
        return PendingIntent.getBroadcast(c, ("act" + k + "/" + a + "/" + b).hashCode(), in, piFlags());
      } catch (Throwable t) {
        return null;
      }
    }
  }

  /** ودجت «قائمة المهام»: علامة الإنجاز تُسجَّل في الطابور وتختفي المهمة فوراً. */
  public static class TaskWidget extends WKBase {
    static final int MAXR = 7;

    static android.widget.RemoteViews build(Context c, int h) {
      android.widget.RemoteViews rv =
          new android.widget.RemoteViews(c.getPackageName(), rid(c, "qm_wk_tasks", "layout"));
      JSONObject x = wkData(c);
      JSONArray q = wkQueue(c);
      JSONObject th = x.optJSONObject("th");
      int fg = col(th, "fg", 0xFF1A1F4D), mu = col(th, "mu", 0xFF6B7090), ac = col(th, "ac", 0xFF1A237E);
      card(c, rv, th);
      ico(c, rv, "qmt_hi", "qmx_ic_td", ac);
      ico(c, rv, "qmt_add", "qmx_ic_plus", ac);
      txt(c, rv, "qmt_ht", "قائمة المهام", fg);
      tap(c, rv, "qmt_hd", open(c, "td"));
      tap(c, rv, "qmt_add", open(c, "td+"));
      JSONObject tk = x.optJSONObject("tk");
      java.util.HashSet<Long> gone = new java.util.HashSet<>();
      for (int i = 0; i < q.length(); i++) {
        JSONObject e = q.optJSONObject(i);
        if (e != null && "td".equals(e.optString("k"))) gone.add(e.optLong("i", -1L));
      }
      ArrayList<Long> ids = new ArrayList<>();
      ArrayList<String> txs = new ArrayList<>();
      JSONArray o = tk == null ? null : tk.optJSONArray("o");
      if (o != null) {
        for (int i = 0; i < o.length(); i++) {
          JSONObject it = o.optJSONObject(i);
          if (it == null) continue;
          long id = it.optLong("i", -1L);
          String t = it.optString("t", "");
          if (t.length() == 0 || gone.contains(id)) continue;
          ids.add(id);
          txs.add(t);
        }
      }
      boolean has = tk != null;
      int total = has ? Math.max(ids.size(), tk.optInt("n", 0) - gone.size()) : 0;
      int room = Math.max(1, Math.min(MAXR, (h - 56) / 36));
      if (total > room) room = Math.max(1, Math.min(MAXR, (h - 74) / 36));
      int shown = Math.min(room, ids.size());
      txt(c, rv, "qmt_hc", has && total > 0 ? total + " متبقية" : "", mu);
      for (int i = 1; i <= MAXR; i++) {
        boolean on = i <= shown;
        show(c, rv, "qmt_r" + i, on);
        if (!on) continue;
        txt(c, rv, "qmt_t" + i, txs.get(i - 1), fg);
        ico(c, rv, "qmt_c" + i, "qmx_ic_circle", ac);
        tap(c, rv, "qmt_c" + i, act(c, "td", String.valueOf(ids.get(i - 1)), ""));
        PendingIntent op = open(c, "td");
        tap(c, rv, "qmt_t" + i, op);
        tap(c, rv, "qmt_r" + i, op);
      }
      int rest = total - shown;
      txt(c, rv, "qmt_more", "وغيرها (" + rest + ")", mu);
      show(c, rv, "qmt_more", rest > 0 && shown > 0);
      show(c, rv, "qmt_em", shown == 0);
      if (shown == 0) txt(c, rv, "qmt_em", has ? "لا مهام متبقية" : "افتح التطبيق لعرض مهامك", mu);
      return rv;
    }
  }

  /** ودجت «متابعة الصلاة»: جامع/بيت لكل صلاة؛ التسجيل فقط على الفارغ، وتعديل المسجَّل من التطبيق. */
  public static class PrayerWidget extends WKBase {
    static final String[] K = {"f", "d", "a", "m", "i"};
    static final String[] N = {"الفجر", "الظهر", "العصر", "المغرب", "العشاء"};

    /** حالة الصلاة اليوم: من اللقطة، ثم ما سُجّل من الودجت ولم يسحبه التطبيق بعد. */
    static String state(JSONObject x, JSONArray q, String p) {
      String today = WidgetProvider.today(), s = "";
      JSONObject pr = x.optJSONObject("pr");
      if (pr != null && today.equals(pr.optString("d", ""))) {
        JSONObject m = pr.optJSONObject("s");
        if (m != null) s = m.optString(p, "");
      }
      for (int i = 0; i < q.length(); i++) {
        JSONObject e = q.optJSONObject(i);
        if (e == null || s.length() > 0) continue;
        if ("pr".equals(e.optString("k")) && today.equals(e.optString("day")) && p.equals(e.optString("p"))) {
          s = e.optString("v", "");
        }
      }
      return s;
    }

    static void pill(
        Context c, android.widget.RemoteViews rv, String bgId, String txId, String label, boolean on, int ac, int mu, int bg) {
      ico(c, rv, bgId, on ? "qmx_pill_on" : "qmx_pill_off", on ? ac : mu);
      txt(c, rv, txId, label, on ? bg : mu);
    }

    static android.widget.RemoteViews build(Context c, int h) {
      android.widget.RemoteViews rv =
          new android.widget.RemoteViews(c.getPackageName(), rid(c, "qm_wk_pray", "layout"));
      JSONObject x = wkData(c);
      JSONArray q = wkQueue(c);
      JSONObject th = x.optJSONObject("th");
      int fg = col(th, "fg", 0xFF1A1F4D), mu = col(th, "mu", 0xFF6B7090), ac = col(th, "ac", 0xFF1A237E);
      int bg = col(th, "bg", 0xFFFFFFFF), bad = col(th, "bad", 0xFFC62828);
      card(c, rv, th);
      ico(c, rv, "qmp_hi", "qmx_ic_pr", ac);
      txt(c, rv, "qmp_ht", "متابعة الصلاة", fg);
      tap(c, rv, "qmp_hd", open(c, "pr"));
      int done = 0;
      for (int i = 0; i < 5; i++) {
        String k = K[i], s = state(x, q, k);
        boolean m = "m".equals(s), b = "h".equals(s);
        if (m || b) done++;
        txt(c, rv, "qmp_n" + i, N[i], "x".equals(s) ? bad : fg);
        pill(c, rv, "qmp_ab" + i, "qmp_at" + i, "جامع", m, ac, mu, bg);
        pill(c, rv, "qmp_bb" + i, "qmp_bt" + i, "بيت", b, ac, mu, bg);
        boolean free = s.length() == 0;
        tap(c, rv, "qmp_a" + i, free ? act(c, "pr", k, "m") : open(c, "pr"));
        tap(c, rv, "qmp_b" + i, free ? act(c, "pr", k, "h") : open(c, "pr"));
      }
      JSONObject pr = x.optJSONObject("pr");
      int st = (pr != null && WidgetProvider.today().equals(pr.optString("d", ""))) ? pr.optInt("st", 0) : 0;
      txt(c, rv, "qmp_hs", st > 0 ? st + " يوم متتالٍ" : "", mu);
      txt(c, rv, "qmp_hc", done + "/5", done == 5 ? ac : mu);
      return rv;
    }
  }

  /** ودجت «التذكيرات»: تذكيرات اليوم كما تظهر في واجهة التطبيق؛ اللمس يفتح الصفحة المعنية. */
  public static class RemindWidget extends WKBase {
    static final int MAXR = 6;

    static android.widget.RemoteViews build(Context c, int h) {
      android.widget.RemoteViews rv =
          new android.widget.RemoteViews(c.getPackageName(), rid(c, "qm_wk_rem", "layout"));
      JSONObject x = wkData(c);
      JSONObject th = x.optJSONObject("th");
      int fg = col(th, "fg", 0xFF1A1F4D), mu = col(th, "mu", 0xFF6B7090), ac = col(th, "ac", 0xFF1A237E);
      card(c, rv, th);
      ico(c, rv, "qmr_hi", "qmx_ic_rem", ac);
      txt(c, rv, "qmr_ht", "التذكيرات", fg);
      tap(c, rv, "qmr_hd", open(c, "rb"));
      JSONArray rm = x.optJSONArray("rm");
      boolean fresh = WidgetProvider.today().equals(x.optString("d", ""));
      int n = (fresh && rm != null) ? rm.length() : 0;
      int room = Math.max(1, Math.min(MAXR, (h - 56) / 46));
      if (n > room) room = Math.max(1, Math.min(MAXR, (h - 74) / 46));
      int shown = Math.min(room, n);
      txt(c, rv, "qmr_hc", n > 0 ? String.valueOf(n) : "", mu);
      for (int i = 1; i <= MAXR; i++) {
        boolean on = i <= shown;
        show(c, rv, "qmr_r" + i, on);
        if (!on) continue;
        JSONObject it = rm.optJSONObject(i - 1);
        if (it == null) it = new JSONObject();
        String k = it.optString("k", "rem");
        String ic = "qmx_ic_" + k;
        if (rid(c, ic, "drawable") == 0) ic = "qmx_ic_rem";
        ico(c, rv, "qmr_i" + i, ic, ac);
        txt(c, rv, "qmr_t" + i, it.optString("t", ""), fg);
        String s = it.optString("s", "");
        txt(c, rv, "qmr_s" + i, s, mu);
        show(c, rv, "qmr_s" + i, s.length() > 0);
        tap(c, rv, "qmr_r" + i, open(c, it.optString("g", "rb")));
      }
      int rest = n - shown;
      txt(c, rv, "qmr_more", "وغيرها (" + rest + ")", mu);
      show(c, rv, "qmr_more", rest > 0 && shown > 0);
      show(c, rv, "qmr_em", shown == 0);
      if (shown == 0) {
        txt(c, rv, "qmr_em", (rm == null || !fresh) ? "افتح التطبيق لتحديث تذكيرات اليوم" : "لا تذكيرات الآن", mu);
      }
      return rv;
    }
  }

  /** ودجت «تابع القراءة»: آخر كتاب فُتح ونسبة تقدّمه وهدف اليوم؛ اللمس يفتح الكتاب عند آخر صفحة. */
  public static class ReadWidget extends WKBase {
    static final int SEG = 10;

    static android.widget.RemoteViews build(Context c, int h) {
      android.widget.RemoteViews rv =
          new android.widget.RemoteViews(c.getPackageName(), rid(c, "qm_wk_read", "layout"));
      JSONObject x = wkData(c);
      JSONObject th = x.optJSONObject("th");
      int fg = col(th, "fg", 0xFF1A1F4D), mu = col(th, "mu", 0xFF6B7090), ac = col(th, "ac", 0xFF1A237E);
      int bd = col(th, "bd", 0xFFDFE2F0), on = col(th, "on", 0xFFFFFFFF);
      card(c, rv, th);
      ico(c, rv, "qmd_hi", "qmx_ic_wr", ac);
      txt(c, rv, "qmd_ht", "تابع القراءة", fg);
      PendingIntent go = open(c, "rd");
      tap(c, rv, "qmx_root", go);
      tap(c, rv, "qmd_body", go);
      JSONObject r = x.optJSONObject("rd");
      String nm = r == null ? "" : r.optString("n", "").trim();
      int np = r == null ? 0 : r.optInt("np", 0);
      boolean has = nm.length() > 0 && np > 1;
      show(c, rv, "qmd_em", !has);
      show(c, rv, "qmd_sp", has);
      show(c, rv, "qmd_nm", has);
      show(c, rv, "qmd_pg", has);
      show(c, rv, "qmd_bar", has);
      if (!has) {
        txt(c, rv, "qmd_hc", "", mu);
        txt(c, rv, "qmd_em", "افتح كتاباً من مكتبتك لتبدأ", mu);
        show(c, rv, "qmd_st", false);
        show(c, rv, "qmd_bt", false);
        return rv;
      }
      int lp = Math.max(1, Math.min(np, r.optInt("lp", 1)));
      int pct = Math.round(lp * 100f / np);
      txt(c, rv, "qmd_hc", pct + "%", mu);
      txt(c, rv, "qmd_nm", nm, fg);
      txt(c, rv, "qmd_pg", "صفحة " + lp + " من " + np, mu);
      int fill = Math.round(lp * (float) SEG / np);
      for (int i = 1; i <= SEG; i++) {
        rv.setInt(rid(c, "qmd_b" + i, "id"), "setColorFilter", i <= fill ? ac : bd);
      }
      String st = "";
      if (WidgetProvider.today().equals(x.optString("d", ""))) {
        int m = r.optInt("m", 0), g = r.optInt("g", 0), k = r.optInt("s", 0);
        if (g > 0) st = m >= g ? "أكملت هدف اليوم ✓" : "اليوم " + m + " من " + g + " د";
        if (k > 0) st += (st.length() > 0 ? " • " : "") + k + " يوم متواصل";
      }
      boolean showSt = h >= 130 && st.length() > 0;
      show(c, rv, "qmd_st", showSt);
      if (showSt) txt(c, rv, "qmd_st", st, mu);
      boolean showBt = h >= 160;
      show(c, rv, "qmd_bt", showBt);
      if (showBt) {
        rv.setInt(rid(c, "qmd_btb", "id"), "setColorFilter", ac);
        txt(c, rv, "qmd_btt", lp >= np ? "فتح الكتاب" : "متابعة من صفحة " + lp, on);
      }
      return rv;
    }
  }

  /** يستقبل ضغطة الودجت ويخزّنها في الطابور ثم يحدّثه فوراً (بلا فتح التطبيق). */
  public static class WKActReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
      try {
        String k = in.getStringExtra("k"), a = in.getStringExtra("a"), b = in.getStringExtra("b");
        if (k == null || a == null) return;
        synchronized (WK_LOCK) {
          JSONArray q = wkQueue(c);
          if (q.length() >= 200) return;
          JSONObject e = new JSONObject();
          if ("td".equals(k)) {
            long id = Long.parseLong(a);
            for (int i = 0; i < q.length(); i++) {
              JSONObject o = q.optJSONObject(i);
              if (o != null && "td".equals(o.optString("k")) && o.optLong("i", -1L) == id) return;
            }
            e.put("k", "td");
            e.put("i", id);
          } else if ("pr".equals(k)) {
            boolean okK = false;
            for (String p : PrayerWidget.K) if (p.equals(a)) okK = true;
            if (!okK || !("m".equals(b) || "h".equals(b))) return;
            if (PrayerWidget.state(wkData(c), q, a).length() > 0) return;
            e.put("k", "pr");
            e.put("p", a);
            e.put("v", b);
            e.put("day", WidgetProvider.today());
          } else {
            return;
          }
          e.put("t", System.currentTimeMillis());
          q.put(e);
          wkPrefs(c).edit().putString("q", q.toString()).commit();
        }
        WKBase.updateAll(c);
      } catch (Throwable t) {
      }
    }
  }
  // ===== WK-END =====

  public static class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
      try {
        int id = in.getIntExtra("id", -1);
        JSONArray a = loadItems(c);
        for (int i = 0; i < a.length(); i++) {
          JSONObject it = a.optJSONObject(i);
          if (it == null || it.optInt("id") != id) continue;
          show(c, it);
          if (it.optBoolean("once")) {
            a.remove(i);
            store(c, a);
          } else {
            arm(c, it);
          }
          break;
        }
      } catch (Throwable t) {
      }
    }
  }

  public static class SnoozeReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
      try {
        int id = in.getIntExtra("id", -1);
        NotificationManagerCompat.from(c).cancel(id);
        String act = in.getAction();
        if (act != null && act.startsWith("qm.snooze.")) {
          JSONObject o = new JSONObject();
          int nid = 700000 + (int) ((System.currentTimeMillis() / 1000L) % 200000L);
          o.put("id", nid);
          o.put("kind", in.getStringExtra("kind"));
          o.put("title", in.getStringExtra("title"));
          o.put("body", in.getStringExtra("body"));
          o.put("once", true);
          o.put("snz", 1);
          o.put("at", System.currentTimeMillis() + 10L * 60L * 1000L);
          JSONArray a = loadItems(c);
          a.put(o);
          store(c, a);
          arm(c, o);
        }
      } catch (Throwable t) {
      }
    }
  }

  public static class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
      try {
        JSONArray a = loadItems(c);
        for (int i = 0; i < a.length(); i++) {
          JSONObject it = a.optJSONObject(i);
          if (it != null) arm(c, it);
        }
      } catch (Throwable t) {
      }
    }
  }
}
