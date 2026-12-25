# True (الحالي) = صلاحيات «كل الملفات» و«تجاهل تحسين البطارية» (فحص تلقائي لملفات PDF + منبّهات موثوقة).
# إن ظهر تحذير Play Protect وأردت تجربة نسخة بدونهما غيّرها إلى False (يبقى «رفع ملف/مجلد» يعمل،
# لكن صفحة «الوصول إلى كل الملفات» في إعدادات الهاتف تكون مقفولة لأن الإذن غير مُعلَن).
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


# ===== ودجت المهام • متابعة الصلاة • التذكيرات (اختياري: لا يُضاف إلا إن وُجد WKBase داخل PdfScanPlugin.java) =====
try:
    jp = 'android/app/src/main/java/com/quran/muthabbit/PdfScanPlugin.java'
    if os.path.exists(jp) and 'class WKBase' in open(jp, encoding='utf8').read():
        res = 'android/app/src/main/res'
        for d in ('layout', 'xml', 'drawable'):
            os.makedirs(res + '/' + d, exist_ok=True)
        NSA = 'xmlns:android="http://schemas.android.com/apk/res/android"'
        HDR = '<?xml version="1.0" encoding="utf-8"?>\n'

        def wfile(path, txt):
            open(res + '/' + path, 'w', encoding='utf8').write(txt)

        # --- خلفيات الكروت والأزرار (تُلوَّن من ثيم التطبيق وقت التشغيل) ---
        wfile('drawable/qmx_card.xml', HDR + '<shape ' + NSA + ' android:shape="rectangle">\n    <solid android:color="#FFFFFFFF" />\n    <corners android:radius="20dp" />\n</shape>\n')
        wfile('drawable/qmx_card_bd.xml', HDR + '<shape ' + NSA + ' android:shape="rectangle">\n    <stroke android:width="1dp" android:color="#FFFFFFFF" />\n    <corners android:radius="20dp" />\n</shape>\n')
        wfile('drawable/qmx_pill_on.xml', HDR + '<shape ' + NSA + ' android:shape="rectangle">\n    <solid android:color="#FFFFFFFF" />\n    <corners android:radius="13dp" />\n</shape>\n')
        wfile('drawable/qmx_pill_off.xml', HDR + '<shape ' + NSA + ' android:shape="rectangle">\n    <stroke android:width="1dp" android:color="#FFFFFFFF" />\n    <corners android:radius="13dp" />\n</shape>\n')

        # --- أيقونات التطبيق نفسها (خطّية مستديرة الأطراف، 24x24) ---
        ICONS = {
            'td': ['M8,4h8a4,4 0 0 1 4,4v8a4,4 0 0 1 -4,4h-8a4,4 0 0 1 -4,-4v-8a4,4 0 0 1 4,-4z', 'm8.5 12.3 2.5 2.5 4.5-5'],
            'plus': ['M12 5v14M5 12h14'],
            'circle': ['M3,12a9,9 0 1,0 18,0a9,9 0 1,0 -18,0'],
            'pr': ['M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'],
            'rem': ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0'],
            'gl': ['M3,12a9,9 0 1,0 18,0a9,9 0 1,0 -18,0', 'M7,12a5,5 0 1,0 10,0a5,5 0 1,0 -10,0', 'M11,12a1,1 0 1,0 2,0a1,1 0 1,0 -2,0'],
            'wr': ['M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z', 'M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z'],
            'kh': ['M3,12a9,9 0 1,0 18,0a9,9 0 1,0 -18,0', 'M8,12a4,4 0 1,0 8,0a4,4 0 1,0 -8,0'],
            'hp': ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4M12 17h.01'],
            'rv': ['M5,4h14a2,2 0 0 1 2,2v14a2,2 0 0 1 -2,2h-14a2,2 0 0 1 -2,-2v-14a2,2 0 0 1 2,-2z', 'M16 2v4M8 2v4M3 10h18'],
        }
        for nm, ps in ICONS.items():
            body = ''.join('    <path android:pathData="%s" android:fillColor="#00000000" android:strokeColor="#FFFFFFFF" android:strokeWidth="2" android:strokeLineCap="round" android:strokeLineJoin="round" />\n' % p for p in ps)
            wfile('drawable/qmx_ic_%s.xml' % nm, HDR + '<vector ' + NSA + '\n    android:width="24dp"\n    android:height="24dp"\n    android:viewportWidth="24"\n    android:viewportHeight="24">\n' + body + '</vector>\n')

        # --- أدوات بناء الـ layout ---
        def card(body):
            return (HDR + '<FrameLayout ' + NSA + '\n    android:id="@+id/qmx_root"\n    android:layout_width="match_parent"\n    android:layout_height="match_parent"\n    android:layoutDirection="rtl">\n'
                    '    <ImageView android:id="@+id/qmx_bg" android:layout_width="match_parent" android:layout_height="match_parent" android:importantForAccessibility="no" android:scaleType="fitXY" android:src="@drawable/qmx_card" />\n'
                    '    <ImageView android:id="@+id/qmx_bd" android:layout_width="match_parent" android:layout_height="match_parent" android:importantForAccessibility="no" android:scaleType="fitXY" android:src="@drawable/qmx_card_bd" />\n'
                    + body + '</FrameLayout>\n')

        def icon(i, size, drawable, pad=0, desc=None):
            return ('<ImageView android:id="@+id/%s" android:layout_width="%sdp" android:layout_height="%sdp" %s%s android:src="@drawable/%s" />' % (
                i, size, size, ('android:padding="%sdp"' % pad) if pad else '', (' android:contentDescription="%s"' % desc) if desc else ' android:importantForAccessibility="no"', drawable))

        def tv(i, size, color, text='', bold=False, weight=False, margin_start=0, w='wrap_content', h='wrap_content', gravity='start', lines=1, vis=None, extra=''):
            return ('<TextView android:id="@+id/%s" android:layout_width="%s" android:layout_height="%s"%s%s android:ellipsize="end" android:gravity="%s" android:maxLines="%d"%s android:textColor="%s" android:textSize="%dsp"%s%s />' % (
                i, '0dp' if weight else w, h,
                ' android:layout_weight="1"' if weight else '',
                (' android:layout_marginStart="%ddp"' % margin_start) if margin_start else '',
                gravity, lines,
                (' android:text="%s"' % text) if text else '', color, size,
                ' android:textStyle="bold"' if bold else '',
                (' android:visibility="%s"' % vis) if vis else '') + extra)

        INK = '#FF1A1F4D'
        MUT = '#FF6B7090'

        def header(p, drawable, title, add=False):
            s = '        <LinearLayout android:id="@+id/%shd" android:layout_width="match_parent" android:layout_height="%s" android:gravity="center_vertical" android:orientation="horizontal">\n' % (p, '40dp' if add else ('24dp' if p == 'qmp_' else '28dp'))
            s += '            ' + icon(p + 'hi', 20, drawable) + '\n'
            s += '            ' + tv(p + 'ht', 15, INK, title, bold=True, weight=True, margin_start=8) + '\n'
            if p == 'qmp_':
                s += '            ' + tv(p + 'hs', 11, MUT, '', margin_start=6) + '\n'
            s += '            ' + tv(p + 'hc', 12, MUT, '', bold=(p == 'qmp_'), margin_start=8) + '\n'
            if add:
                s += '            ' + icon(p + 'add', 36, 'qmx_ic_plus', pad=8, desc='إضافة مهمة') + '\n'
            s += '        </LinearLayout>\n'
            return s

        BODY_OPEN = '    <LinearLayout android:id="@+id/%sbody" android:layout_width="match_parent" android:layout_height="match_parent" android:orientation="vertical" android:paddingStart="%s" android:paddingEnd="%s" android:paddingTop="%s" android:paddingBottom="%s">\n'
        BODY_CLOSE = '    </LinearLayout>\n'

        def tail(p, empty_text):
            return ('        ' + tv(p + 'more', 11, MUT, '', vis='gone', w='match_parent', extra='') + '\n'
                    '        ' + tv(p + 'em', 13, MUT, empty_text, w='match_parent', h='0dp', gravity='center', extra='').replace(' android:layout_width="match_parent" android:layout_height="0dp"', ' android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="1"') + '\n')

        # --- ودجت المهام ---
        rows = ''
        for n in range(1, 8):
            rows += ('        <LinearLayout android:id="@+id/qmt_r%d" android:layout_width="match_parent" android:layout_height="36dp" android:gravity="center_vertical" android:orientation="horizontal" android:visibility="gone">\n' % n
                     + '            ' + icon('qmt_c%d' % n, 36, 'qmx_ic_circle', pad=8, desc='إنجاز المهمة') + '\n'
                     + '            ' + tv('qmt_t%d' % n, 14, INK, weight=True, h='match_parent', gravity='center_vertical|start', margin_start=2) + '\n'
                     + '        </LinearLayout>\n')
        wfile('layout/qm_wk_tasks.xml', card(BODY_OPEN % ('qmt_', '12dp', '12dp', '8dp', '8dp') + header('qmt_', 'qmx_ic_td', 'قائمة المهام', add=True) + rows + tail('qmt_', 'افتح التطبيق لعرض مهامك') + BODY_CLOSE))

        # --- ودجت متابعة الصلاة ---
        cols = ''
        for n in range(5):
            cols += ('            <LinearLayout android:layout_width="0dp" android:layout_height="wrap_content" android:layout_weight="1" android:gravity="center_horizontal" android:orientation="vertical" android:paddingStart="2dp" android:paddingEnd="2dp">\n'
                     + '                ' + tv('qmp_n%d' % n, 12, INK, bold=True, w='match_parent', gravity='center') + '\n')
            for side, lab in (('a', 'جامع'), ('b', 'بيت')):
                cols += ('                <FrameLayout android:id="@+id/qmp_%s%d" android:layout_width="match_parent" android:layout_height="22dp" android:layout_marginTop="2dp">\n' % (side, n)
                         + '                    <ImageView android:id="@+id/qmp_%sb%d" android:layout_width="match_parent" android:layout_height="match_parent" android:importantForAccessibility="no" android:scaleType="fitXY" android:src="@drawable/qmx_pill_off" />\n' % (side, n)
                         + '                    ' + tv('qmp_%st%d' % (side, n), 11, MUT, lab, w='match_parent', h='match_parent', gravity='center') + '\n'
                         + '                </FrameLayout>\n')
            cols += '            </LinearLayout>\n'
        wfile('layout/qm_wk_pray.xml', card(BODY_OPEN % ('qmp_', '10dp', '10dp', '6dp', '6dp') + header('qmp_', 'qmx_ic_pr', 'متابعة الصلاة')
                                           + '        <LinearLayout android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="1" android:gravity="center_vertical" android:orientation="horizontal">\n' + cols + '        </LinearLayout>\n' + BODY_CLOSE))

        # --- ودجت التذكيرات ---
        rows = ''
        for n in range(1, 7):
            rows += ('        <LinearLayout android:id="@+id/qmr_r%d" android:layout_width="match_parent" android:layout_height="46dp" android:gravity="center_vertical" android:orientation="horizontal" android:visibility="gone">\n' % n
                     + '            ' + icon('qmr_i%d' % n, 20, 'qmx_ic_rem') + '\n'
                     + '            <LinearLayout android:layout_width="0dp" android:layout_height="wrap_content" android:layout_marginStart="10dp" android:layout_weight="1" android:orientation="vertical">\n'
                     + '                ' + tv('qmr_t%d' % n, 13, INK, bold=True, w='match_parent') + '\n'
                     + '                ' + tv('qmr_s%d' % n, 11, MUT, w='match_parent') + '\n'
                     + '            </LinearLayout>\n        </LinearLayout>\n')
        wfile('layout/qm_wk_rem.xml', card(BODY_OPEN % ('qmr_', '12dp', '12dp', '8dp', '8dp') + header('qmr_', 'qmx_ic_rem', 'التذكيرات') + rows + tail('qmr_', 'افتح التطبيق لتحديث تذكيرات اليوم') + BODY_CLOSE))

        # --- ودجت تابع القراءة (يُنشأ فقط إن وُجد ReadWidget في الجافا) ---
        HAS_RD = 'class ReadWidget' in open(jp, encoding='utf8').read()
        if HAS_RD:
            segs = ''
            for n in range(1, 11):
                segs += ('                <ImageView android:id="@+id/qmd_b%d" android:layout_width="0dp" android:layout_height="6dp" android:layout_weight="1"%s android:importantForAccessibility="no" android:scaleType="fitXY" android:src="@drawable/qmx_pill_on" />\n' % (n, '' if n == 1 else ' android:layout_marginStart="3dp"'))
            rd_body = (
                '        <TextView android:id="@+id/qmd_nm" android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_marginTop="2dp" android:ellipsize="end" android:gravity="start" android:maxLines="1" android:textColor="' + INK + '" android:textSize="15sp" android:textStyle="bold" android:visibility="gone" />\n'
                '        <TextView android:id="@+id/qmd_pg" android:layout_width="match_parent" android:layout_height="wrap_content" android:ellipsize="end" android:gravity="start" android:maxLines="1" android:textColor="' + MUT + '" android:textSize="12sp" android:visibility="gone" />\n'
                '        <LinearLayout android:id="@+id/qmd_bar" android:layout_width="match_parent" android:layout_height="6dp" android:layout_marginTop="8dp" android:orientation="horizontal" android:visibility="gone">\n' + segs + '        </LinearLayout>\n'
                '        <TextView android:id="@+id/qmd_st" android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_marginTop="6dp" android:ellipsize="end" android:gravity="start" android:maxLines="1" android:textColor="' + MUT + '" android:textSize="11sp" android:visibility="gone" />\n'
                '        <View android:id="@+id/qmd_sp" android:layout_width="match_parent" android:layout_height="0dp" android:layout_weight="1" android:visibility="gone" />\n'
                '        <FrameLayout android:id="@+id/qmd_bt" android:layout_width="match_parent" android:layout_height="34dp" android:layout_marginTop="6dp" android:visibility="gone">\n'
                '            <ImageView android:id="@+id/qmd_btb" android:layout_width="match_parent" android:layout_height="match_parent" android:importantForAccessibility="no" android:scaleType="fitXY" android:src="@drawable/qmx_pill_on" />\n'
                '            <TextView android:id="@+id/qmd_btt" android:layout_width="match_parent" android:layout_height="match_parent" android:ellipsize="end" android:gravity="center" android:maxLines="1" android:textColor="#FFFFFFFF" android:textSize="13sp" android:textStyle="bold" />\n'
                '        </FrameLayout>\n')
            wfile('layout/qm_wk_read.xml', card(BODY_OPEN % ('qmd_', '12dp', '12dp', '8dp', '8dp') + header('qmd_', 'qmx_ic_wr', 'تابع القراءة') + rd_body + tail('qmd_', 'افتح كتاباً من مكتبتك لتبدأ') + BODY_CLOSE))

        # --- ملفات تعريف الودجت ---
        def winfo(name, layout, w, h, rw, rh):
            wfile('xml/%s.xml' % name, HDR + '<appwidget-provider ' + NSA + '\n    android:initialLayout="@layout/%s"\n    android:minHeight="%sdp"\n    android:minResizeHeight="%sdp"\n    android:minResizeWidth="%sdp"\n    android:minWidth="%sdp"\n    android:resizeMode="horizontal|vertical"\n    android:updatePeriodMillis="1800000"\n    android:widgetCategory="home_screen" />\n' % (layout, h, rh, rw, w))
        winfo('qm_wk_tasks_info', 'qm_wk_tasks', 250, 180, 180, 110)
        winfo('qm_wk_pray_info', 'qm_wk_pray', 250, 110, 180, 100)
        winfo('qm_wk_rem_info', 'qm_wk_rem', 250, 180, 180, 110)
        if HAS_RD:
            winfo('qm_wk_read_info', 'qm_wk_read', 250, 110, 180, 100)

        # --- تسجيلها في AndroidManifest ---
        mp = 'android/app/src/main/AndroidManifest.xml'
        mm = open(mp, encoding='utf8').read()
        if 'PdfScanPlugin$TaskWidget' not in mm:
            def wrc(cls, label, info):
                return ('\n        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$%s" android:exported="true" android:label="%s">\n'
                        '            <intent-filter>\n                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />\n            </intent-filter>\n'
                        '            <meta-data android:name="android.appwidget.provider" android:resource="@xml/%s" />\n        </receiver>' % (cls, label, info))
            wr2 = (wrc('TaskWidget', 'قائمة المهام', 'qm_wk_tasks_info') + wrc('PrayerWidget', 'متابعة الصلاة', 'qm_wk_pray_info') + wrc('RemindWidget', 'التذكيرات', 'qm_wk_rem_info')
                   + '\n        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$WKActReceiver" android:exported="false" />\n    ')
            assert '</application>' in mm
            mm = mm.replace('</application>', wr2 + '</application>', 1)
            open(mp, 'w', encoding='utf8').write(mm)
        if HAS_RD and 'PdfScanPlugin$ReadWidget' not in mm:
            mm = open(mp, encoding='utf8').read()
            rr = ('\n        <receiver android:name="com.quran.muthabbit.PdfScanPlugin$ReadWidget" android:exported="true" android:label="تابع القراءة">\n'
                  '            <intent-filter>\n                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />\n            </intent-filter>\n'
                  '            <meta-data android:name="android.appwidget.provider" android:resource="@xml/qm_wk_read_info" />\n        </receiver>\n    ')
            assert '</application>' in mm
            mm = mm.replace('</application>', rr + '</application>', 1)
            open(mp, 'w', encoding='utf8').write(mm)
        print('widgets2 added')
except Exception as e:
    print('widgets2 skipped', e)
