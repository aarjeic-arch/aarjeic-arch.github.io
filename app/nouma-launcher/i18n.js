/* ============================================================================
 * NOUMA Launcher — i18n (EN + AR with full RTL)
 * Base strings come from the Android res/values/strings.xml and
 * res/values-ar/strings.xml; remaining UI labels are translated into natural
 * Arabic. Usage: I18N.setLang('en'|'ar'); I18N.t('key', {n: 3}).
 * ==========================================================================*/
'use strict';

const I18N = (() => {

  const dict = {
    en: {
      appName: 'NOUMA',
      appFullName: 'NOUMA Launcher',
      // Top bar
      searchPlaceholder: 'Search apps',
      switchLayout: 'Switch layout',
      wallpapers: 'Wallpapers',
      privacyVault: 'Privacy Vault',
      toggleLanguage: 'العربية',
      minimize: 'Minimize',
      fullscreen: 'Toggle fullscreen',
      closeWindow: 'Close',
      // Layout modes
      modeSphere: '3-D Sphere',
      modeCube: '3-D Cube',
      modePyramid: '3-D Pyramid',
      modeGrid: 'Classic Grid',
      modeList: 'Minimal List',
      // Onboarding
      onb1Title: 'Welcome to NOUMA',
      onb1Body: 'Your apps, arranged on a living cosmic sphere. Drag to orbit. Tap to launch.',
      onb2Title: 'Fibonacci Precision',
      onb2Body: 'A golden-angle lattice distributes every app evenly — no clusters, no clutter.',
      onb3Title: 'Make It Home',
      onb3Body: 'Choose NOUMA Launcher as your default home to live in orbit every day.',
      skip: 'Skip',
      next: 'Next',
      launch: 'Launch',
      // App action dialog
      dlgLaunch: 'Launch',
      dlgAppInfo: 'App info',
      dlgHide: 'Hide from sphere',
      dlgLock: 'Lock with Windows Hello',
      dlgUnlock: 'Remove lock',
      dlgUninstall: 'Uninstall',
      dlgClose: 'Close',
      // Search / empty states
      noMatchingApps: 'No matching apps',
      noAppsFound: 'No apps found',
      launches: '{n} launches',
      // Wallpaper screen
      wpTitle: 'Cosmic Wallpaper Engine',
      wpLiveTitle: 'Live · 60 fps Cosmic Sphere',
      wpLiveDesc: 'The same Fibonacci lattice as your home sphere, alive behind it — 180 glowing nodes, 120 twinkling stars, swipe parallax.',
      wpSetLive: 'Set Live Cosmic Wallpaper',
      wpLiveActive: 'Live wallpaper active ✦',
      wpThemesTitle: 'Shape Themes · Home + Lock auto-pair',
      wpThemesPaired: 'Paired with your {shape} layout — picking the sphere, cube or pyramid applies its matching Home & Lock artwork automatically.',
      wpThemesUnpaired: 'Pick the sphere, cube or pyramid layout on Home — its matching Home & Lock artwork pair applies automatically.',
      themeScifi: 'Sci-Fi',
      themeMath: 'Math',
      themeGolden: 'Golden',
      shapeSphere: 'sphere',
      shapeCube: 'cube',
      shapePyramid: 'pyramid',
      homeTab: 'Home',
      lockTab: 'Lock',
      wpCrystalTitle: 'Bundled · Cosmic Crystalline Lattice',
      wpCrystalDesc: 'Pixel-perfect for your display. Works offline, no downloads.',
      wpApplyCrystal: 'Apply Crystal Lattice',
      wpBingTitle: 'Online · Bing Daily',
      wpBingNote: 'Auto-refreshes every 24 h in the background',
      wpBingLoading: "Loading today's image…",
      wpApplyBing: "Apply Today's Cosmic Wallpaper",
      wpRefresh: 'Refresh Now (4K)',
      wpBackupTitle: 'Backup · Settings & app state',
      wpBackupDesc: 'Export your launcher settings, hidden/locked apps and usage stats — or restore them on another machine.',
      wpExport: 'Export backup',
      wpImport: 'Import backup',
      statusThemeApplied: '{theme} applied · Home + Lock ✦',
      statusLiveApplied: 'Live cosmic wallpaper applied ✦',
      statusCrystal: 'Crystal lattice applied ✦',
      statusBing: 'Bing daily applied ✦',
      statusBingFail: 'Download failed — check connection',
      statusExported: 'Backup exported ✦',
      statusExportCancel: 'Export cancelled',
      statusImported: 'Backup imported — reloading ✦',
      statusImportFailed: 'Import failed — invalid backup file',
      // Privacy Vault
      vaultTitle: 'Privacy Vault',
      vaultSubtitle: 'Authenticate to manage hidden & locked apps',
      vaultLocked: 'Privacy Vault is locked',
      vaultUnlock: 'Unlock',
      vaultRetryHello: 'Try Windows Hello again',
      vaultHidden: 'Hidden apps ({n})',
      vaultLockedN: 'Locked apps ({n})',
      vaultEmptyHidden: 'Nothing hidden. Right-click or long-press any app to hide it.',
      vaultEmptyLocked: 'No locked apps. Right-click or long-press any app to protect it.',
      unhide: 'Unhide',
      unlockAction: 'Unlock',
      back: 'Back',
      // PIN gate
      pinSetTitle: 'Create a vault PIN',
      pinSetBody: 'Windows Hello is unavailable — set a 4-digit PIN to protect your vault.',
      pinConfirmTitle: 'Confirm your PIN',
      pinEnterTitle: 'Enter vault PIN',
      pinMismatch: 'PINs did not match — try again',
      pinWrong: 'Wrong PIN — try again',
      pinUseHello: 'Use Windows Hello'
    },

    ar: {
      appName: 'نوما',
      appFullName: 'مشغّل نوما',
      // Top bar
      searchPlaceholder: 'ابحث في التطبيقات',
      switchLayout: 'تبديل التخطيط',
      wallpapers: 'الخلفيات',
      privacyVault: 'خزنة الخصوصية',
      toggleLanguage: 'English',
      minimize: 'تصغير',
      fullscreen: 'ملء الشاشة',
      closeWindow: 'إغلاق',
      // Layout modes
      modeSphere: 'كرة ثلاثية الأبعاد',
      modeCube: 'مكعّب ثلاثي الأبعاد',
      modePyramid: 'هرم ثلاثي الأبعاد',
      modeGrid: 'شبكة كلاسيكية',
      modeList: 'قائمة مصغّرة',
      // Onboarding
      onb1Title: 'مرحباً بك في نوما',
      onb1Body: 'تطبيقاتك مرتّبة على كرة كونية حيّة. اسحب للدوران حولها، وانقر على أي تطبيق لتشغيله.',
      onb2Title: 'دقة فيبوناتشي',
      onb2Body: 'شبكة الزاوية الذهبية توزّع كل تطبيق بالتساوي على السطح — بلا تكتّلات وبلا فوضى.',
      onb3Title: 'اجعله شاشتك الرئيسية',
      onb3Body: 'اختر مشغّل نوما كمشغّلك الافتراضي لتعيش في المدار كل يوم.',
      skip: 'تخطٍّ',
      next: 'التالي',
      launch: 'انطلق',
      // App action dialog
      dlgLaunch: 'تشغيل',
      dlgAppInfo: 'معلومات التطبيق',
      dlgHide: 'إخفاء من الكرة',
      dlgLock: 'قفل عبر Windows Hello',
      dlgUnlock: 'إزالة القفل',
      dlgUninstall: 'إلغاء التثبيت',
      dlgClose: 'إغلاق',
      // Search / empty states
      noMatchingApps: 'لا توجد تطبيقات مطابقة',
      noAppsFound: 'لم يتم العثور على تطبيقات',
      launches: '{n} عملية تشغيل',
      // Wallpaper screen
      wpTitle: 'محرك الخلفيات الكوني',
      wpLiveTitle: 'حيّة · كرة كونية بمعدل 60 إطاراً',
      wpLiveDesc: 'شبكة فيبوناتشي نفسها التي على شاشتك الرئيسية، حيّة خلفها — 180 عقدة متوهّجة و120 نجماً متلألئاً مع تأثير المنظور المتحرك.',
      wpSetLive: 'تفعيل الخلفية الكونية الحيّة',
      wpLiveActive: 'الخلفية الحيّة مفعّلة ✦',
      wpThemesTitle: 'سمات الأشكال · إقران تلقائي للرئيسية والقفل',
      wpThemesPaired: 'مقترنة بتخطيط {shape} — اختيار الكرة أو المكعّب أو الهرم يطبّق عمله الفني المطابق للشاشة الرئيسية والقفل تلقائياً.',
      wpThemesUnpaired: 'اختر تخطيط الكرة أو المكعّب أو الهرم في الشاشة الرئيسية — وسيُطبَّق زوج الخلفيات المطابق تلقائياً.',
      themeScifi: 'خيال علمي',
      themeMath: 'رياضيات',
      themeGolden: 'ذهبي',
      shapeSphere: 'الكرة',
      shapeCube: 'المكعّب',
      shapePyramid: 'الهرم',
      homeTab: 'الرئيسية',
      lockTab: 'القفل',
      wpCrystalTitle: 'مدمجة · شبكة بلّورية كونية',
      wpCrystalDesc: 'بدقة مثالية لشاشتك. تعمل دون اتصال بالإنترنت ولا تحتاج إلى تنزيل.',
      wpApplyCrystal: 'تطبيق الشبكة البلّورية',
      wpBingTitle: 'عبر الإنترنت · صورة Bing اليومية',
      wpBingNote: 'تُحدَّث تلقائياً كل 24 ساعة في الخلفية',
      wpBingLoading: 'جارٍ تحميل صورة اليوم…',
      wpApplyBing: 'تطبيق خلفية اليوم الكونية',
      wpRefresh: 'تحديث الآن (4K)',
      wpBackupTitle: 'النسخ الاحتياطي · الإعدادات وحالة التطبيقات',
      wpBackupDesc: 'صدّر إعدادات المشغّل والتطبيقات المخفية والمقفلة وإحصاءات الاستخدام — أو استعدها على جهاز آخر.',
      wpExport: 'تصدير نسخة احتياطية',
      wpImport: 'استيراد نسخة احتياطية',
      statusThemeApplied: 'تم تطبيق سمة {theme} · الرئيسية + القفل ✦',
      statusLiveApplied: 'تم تفعيل الخلفية الكونية الحيّة ✦',
      statusCrystal: 'تم تطبيق الشبكة البلّورية ✦',
      statusBing: 'تم تطبيق صورة Bing اليومية ✦',
      statusBingFail: 'فشل التنزيل — تحقّق من الاتصال',
      statusExported: 'تم تصدير النسخة الاحتياطية ✦',
      statusExportCancel: 'تم إلغاء التصدير',
      statusImported: 'تم استيراد النسخة الاحتياطية — جارٍ التحديث ✦',
      statusImportFailed: 'فشل الاستيراد — ملف غير صالح',
      // Privacy Vault
      vaultTitle: 'خزنة الخصوصية',
      vaultSubtitle: 'تحقّق من هويتك لإدارة التطبيقات المخفية والمقفلة',
      vaultLocked: 'خزنة الخصوصية مقفلة',
      vaultUnlock: 'فتح القفل',
      vaultRetryHello: 'إعادة المحاولة عبر Windows Hello',
      vaultHidden: 'التطبيقات المخفية ({n})',
      vaultLockedN: 'التطبيقات المقفلة ({n})',
      vaultEmptyHidden: 'لا شيء مخفي. انقر بزر الفأرة الأيمن أو اضغط مطوّلاً على أي تطبيق لإخفائه.',
      vaultEmptyLocked: 'لا توجد تطبيقات مقفلة. انقر بزر الفأرة الأيمن أو اضغط مطوّلاً على أي تطبيق لحمايته.',
      unhide: 'إظهار',
      unlockAction: 'فك القفل',
      back: 'رجوع',
      // PIN gate
      pinSetTitle: 'أنشئ رمز PIN للخزنة',
      pinSetBody: 'ميزة Windows Hello غير متوفرة — عيّن رمز PIN من 4 أرقام لحماية خزنتك.',
      pinConfirmTitle: 'أكّد رمز PIN',
      pinEnterTitle: 'أدخل رمز PIN الخزنة',
      pinMismatch: 'الرمزان غير متطابقين — حاول مجدداً',
      pinWrong: 'رمز غير صحيح — حاول مجدداً',
      pinUseHello: 'استخدام Windows Hello'
    }
  };

  let lang = 'en';

  /** Translate `key`, interpolating {placeholders} from `vars`. */
  function t(key, vars) {
    let s = (dict[lang] && dict[lang][key]) || dict.en[key] || key;
    if (vars) {
      for (const k of Object.keys(vars)) s = s.replaceAll('{' + k + '}', String(vars[k]));
    }
    return s;
  }

  /** Switch language and flip document direction (AR = full RTL). */
  function setLang(l) {
    lang = l === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function getLang() { return lang; }
  function isRTL() { return lang === 'ar'; }

  return { t, setLang, getLang, isRTL };
})();
