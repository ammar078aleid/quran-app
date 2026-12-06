# True = صلاحيات «كل الملفات» و«تجاهل تحسين البطارية» (فحص تلقائي لملفات PDF + منبّهات موثوقة).
# إن ظهر تحذير Play Protect وأردت تجربة نسخة بدونهما غيّرها إلى False (يبقى «رفع ملف/مجلد» يعمل).
FULL_ACCESS = True

p = 'android/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf8').read()
s = s.replace('<application', '<application android:requestLegacyExternalStorage="true"', 1)
import re
s = re.sub(r'android:launchMode="[^"]*"', 'android:launchMode="singleTask"', s)
filters = '''
            <intent-filter>
                <action android:name="android.intent.action.SEND" />
                <action android:name="android.intent.action.SEND_MULTIPLE" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="application/pdf" />
                <data android:mimeType="application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="content" />
                <data android:scheme="file" />
                <data android:mimeType="application/pdf" />
            </intent-filter>
        '''
assert '</activity>' in s
receivers = '''
        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$AlarmReceiver" android:exported="false" />
        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$SnoozeReceiver" android:exported="false" />
        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$BootReceiver" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
        </receiver>
    '''
assert '</application>' in s
s = s.replace('</application>', receivers + '</application>', 1)
s = s.replace('</activity>', filters + '</activity>', 1)
perms = '''    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
'''
if FULL_ACCESS:
    perms += '''    <uses-permission android:name="android.permission.MANAGE_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS" />
'''
s = s.replace('</manifest>', perms + '</manifest>')
open(p, 'w', encoding='utf8').write(s)

g = 'android/app/build.gradle'
t = open(g, encoding='utf8').read()
sign = '''android {
    signingConfigs {
        debug {
            storeFile file("/tmp/apk/ks.jks")
            storePassword System.getenv("KS_PASS") ?: "qmpass123"
            keyAlias "qm"
            keyPassword System.getenv("KS_PASS") ?: "qmpass123"
        }
    }'''
assert 'android {' in t
t = t.replace('android {', sign, 1)
deps = '''dependencies {
    implementation "androidx.credentials:credentials:1.3.0"
    implementation "androidx.credentials:credentials-play-services-auth:1.3.0"
    implementation "com.google.android.libraries.identity.googleid:googleid:1.1.1"'''
assert 'dependencies {' in t
t = t.replace('dependencies {', deps, 1)
open(g, 'w', encoding='utf8').write(t)
import os
os.makedirs('android/app/src/main/res/drawable', exist_ok=True)
open('android/app/src/main/res/drawable/ic_stat_qm.xml', 'w', encoding='utf8').write('''<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFFFF"
        android:fillType="evenOdd"
        android:pathData="M12.00,1.40 L15.10,4.50 L19.50,4.50 L19.50,8.90 L22.60,12.00 L19.50,15.10 L19.50,19.50 L15.10,19.50 L12.00,22.60 L8.90,19.50 L4.50,19.50 L4.50,15.10 L1.40,12.00 L4.50,8.90 L4.50,4.50 L8.90,4.50 Z M8.6,12 a3.4,3.4 0 1,0 6.8,0 a3.4,3.4 0 1,0 -6.8,0 Z" />
</vector>
''')
print('patched OK')


# ===== شاشة البدء: لون العنّابي بدل الأبيض (آمن: لا يكسر البناء إن اختلف القالب) =====
import os
try:
    sp = 'android/app/src/main/res/values/styles.xml'
    if os.path.exists(sp):
        st = open(sp, encoding='utf8').read()
        m = re.search(r'(<style name="AppTheme\.NoActionBarLaunch"[^>]*>)', st)
        if m and 'Theme.SplashScreen' in m.group(1):
            st = re.sub(r'\s*<item name="windowSplashScreenBackground">[^<]*</item>', '', st)
            st = st.replace(m.group(1), m.group(1) + '\n        <item name="windowSplashScreenBackground">#FFFFFF</item>', 1)
            open(sp, 'w', encoding='utf8').write(st)
        elif m:
            st = st.replace(m.group(1), m.group(1) + '\n        <item name="android:windowBackground">#FFFFFF</item>', 1)
            open(sp, 'w', encoding='utf8').write(st)
except Exception as e:
    print('splash style skipped', e)


# ===== ودجت «وِرد اليوم» (اختياري: لا يُضاف إلا إن وُجد WidgetProvider داخل PdfScanPlugin.java) =====
try:
    jp = 'android/app/src/main/java/com/quran/muthabbit/PdfScanPlugin.java'
    if os.path.exists(jp) and 'class WidgetProvider' in open(jp, encoding='utf8').read():
        res = 'android/app/src/main/res'
        for d in ('layout', 'xml', 'drawable'):
            os.makedirs(res + '/' + d, exist_ok=True)
        open(res + '/drawable/qm_widget_bg.xml', 'w', encoding='utf8').write('''<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FF1A237E" />
    <corners android:radius="20dp" />
</shape>
''')
        open(res + '/layout/qm_widget.xml', 'w', encoding='utf8').write('''<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/qmw_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:layoutDirection="rtl"
    android:orientation="vertical"
    android:padding="14dp"
    android:background="@drawable/qm_widget_bg">

    <TextView
        android:id="@+id/qmw_title"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:ellipsize="end"
        android:gravity="start"
        android:maxLines="1"
        android:text="وِرد اليوم"
        android:textColor="#FFFFF8E1"
        android:textSize="16sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/qmw_sub"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="2dp"
        android:ellipsize="end"
        android:gravity="start"
        android:maxLines="1"
        android:text="افتح التطبيق لتحديث مهام اليوم"
        android:textColor="#CCFFFFFF"
        android:textSize="12sp" />

    <ProgressBar
        android:id="@+id/qmw_bar"
        style="?android:attr/progressBarStyleHorizontal"
        android:layout_width="match_parent"
        android:layout_height="6dp"
        android:layout_marginTop="8dp"
        android:layout_marginBottom="6dp"
        android:max="100"
        android:progress="0"
        android:progressBackgroundTint="#33FFFFFF"
        android:progressTint="#FFFFF8E1" />

    <TextView
        android:id="@+id/qmw_l1"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:ellipsize="end"
        android:gravity="start"
        android:maxLines="1"
        android:textColor="#FFFFFFFF"
        android:textSize="13sp"
        android:visibility="gone" />

    <TextView
        android:id="@+id/qmw_l2"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:ellipsize="end"
        android:gravity="start"
        android:maxLines="1"
        android:textColor="#FFFFFFFF"
        android:textSize="13sp"
        android:visibility="gone" />

    <TextView
        android:id="@+id/qmw_l3"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:ellipsize="end"
        android:gravity="start"
        android:maxLines="1"
        android:textColor="#FFFFFFFF"
        android:textSize="13sp"
        android:visibility="gone" />
</LinearLayout>
''')
        open(res + '/xml/qm_widget_info.xml', 'w', encoding='utf8').write('''<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:initialLayout="@layout/qm_widget"
    android:minHeight="110dp"
    android:minWidth="250dp"
    android:resizeMode="horizontal|vertical"
    android:updatePeriodMillis="1800000"
    android:widgetCategory="home_screen" />
''')
        mp = 'android/app/src/main/AndroidManifest.xml'
        mm = open(mp, encoding='utf8').read()
        if 'PdfScanPlugin$WidgetProvider' not in mm:
            wr = '''
        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$WidgetProvider" android:exported="true" android:label="وِرد اليوم">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/qm_widget_info" />
        </receiver>
    '''
            assert '</application>' in mm
            mm = mm.replace('</application>', wr + '</application>', 1)
            open(mp, 'w', encoding='utf8').write(mm)
        print('widget added')
except Exception as e:
    print('widget skipped', e)
