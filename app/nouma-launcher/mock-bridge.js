/* ============================================================================
 * NOUMA Launcher — Browser mock bridge
 * Implements the FULL window.nouma contract (see ../BRIDGE_CONTRACT.md) so the
 * renderer is 100% testable without Electron. This file loads FIRST and only
 * installs window.nouma when the real preload bridge is absent.
 * State is persisted in localStorage. All icons are null → letter avatars.
 * ==========================================================================*/
(function () {
  'use strict';
  if (window.nouma) return; // real Electron bridge already installed

  const LS_SETTINGS = 'nouma.settings.v1';
  const LS_APPSTATE = 'nouma.appstate.v1';
  const LS_AUTOLAUNCH = 'nouma.autolaunch.v1';

  /* ── Fake installed apps (~30 realistic Windows apps) ─────────────────── */
  const INSTALLED = [
    { id: 'C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Microsoft Edge.lnk', name: 'Microsoft Edge', system: false },
    { id: 'shell:explorer', name: 'File Explorer', system: true },
    { id: 'C:\\Windows\\System32\\notepad.exe', name: 'Notepad', system: false },
    { id: 'uwp:Microsoft.WindowsCalculator', name: 'Calculator', system: false },
    { id: 'C:\\Program Files\\Microsoft Office\\WINWORD.EXE', name: 'Word', system: false },
    { id: 'C:\\Program Files\\Microsoft Office\\EXCEL.EXE', name: 'Excel', system: false },
    { id: 'C:\\Program Files\\Microsoft Office\\POWERPNT.EXE', name: 'PowerPoint', system: false },
    { id: 'uwp:Microsoft.OutlookForWindows', name: 'Outlook', system: false },
    { id: 'uwp:MSTeams', name: 'Microsoft Teams', system: false },
    { id: 'uwp:Microsoft.Office.OneNote', name: 'OneNote', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Local\\Programs\\Microsoft VS Code\\Code.exe', name: 'Visual Studio Code', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Roaming\\Spotify\\Spotify.exe', name: 'Spotify', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Local\\Discord\\app-1.0.9\\Discord.exe', name: 'Discord', system: false },
    { id: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', name: 'Google Chrome', system: false },
    { id: 'C:\\Program Files\\Mozilla Firefox\\firefox.exe', name: 'Firefox', system: false },
    { id: 'C:\\Program Files\\Adobe\\Adobe Photoshop 2024\\Photoshop.exe', name: 'Adobe Photoshop', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Roaming\\Zoom\\bin\\Zoom.exe', name: 'Zoom', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Local\\slack\\slack.exe', name: 'Slack', system: false },
    { id: 'C:\\Program Files (x86)\\Steam\\steam.exe', name: 'Steam', system: false },
    { id: 'C:\\Program Files\\VideoLAN\\VLC\\vlc.exe', name: 'VLC Media Player', system: false },
    { id: 'uwp:Microsoft.Paint', name: 'Paint', system: false },
    { id: 'uwp:Microsoft.ScreenSketch', name: 'Snipping Tool', system: false },
    { id: 'uwp:Microsoft.Windows.Settings', name: 'Settings', system: true },
    { id: 'uwp:Microsoft.WindowsStore', name: 'Microsoft Store', system: true },
    { id: 'uwp:Microsoft.WindowsTerminal', name: 'Windows Terminal', system: false },
    { id: 'uwp:Microsoft.PowerShell', name: 'PowerShell', system: false },
    { id: 'uwp:Microsoft.GamingApp', name: 'Xbox', system: false },
    { id: 'uwp:5319275A.WhatsAppDesktop', name: 'WhatsApp', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Roaming\\Telegram Desktop\\Telegram.exe', name: 'Telegram', system: false },
    { id: 'C:\\Users\\baaj\\AppData\\Local\\GitHubDesktop\\GitHubDesktop.exe', name: 'GitHub Desktop', system: false },
    { id: 'C:\\Program Files\\obs-studio\\bin\\64bit\\obs64.exe', name: 'OBS Studio', system: false },
    { id: 'uwp:Microsoft.YourPhone', name: 'Phone Link', system: false }
  ];

  /* ── Default settings (exact contract shape) ──────────────────────────── */
  const DEFAULT_SETTINGS = {
    onboardingDone: false,
    launcherMode: 'sphere',
    shapeTheme: 'scifi',
    shapeScale: 1.0,
    language: 'en',
    wallpaper: { source: 'live', theme: 'scifi' },
    vaultPinHash: null
  };

  /* ── localStorage helpers ─────────────────────────────────────────────── */
  function loadSettings() {
    try {
      const raw = localStorage.getItem(LS_SETTINGS);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
      return deepMerge(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    }
  }
  function saveSettings(s) {
    localStorage.setItem(LS_SETTINGS, JSON.stringify(s));
  }
  function loadAppState() {
    try {
      return JSON.parse(localStorage.getItem(LS_APPSTATE) || '{}');
    } catch (e) {
      return {};
    }
  }
  function saveAppState(s) {
    localStorage.setItem(LS_APPSTATE, JSON.stringify(s));
  }

  /** Deep merge (plain objects only), mirrors the contract's setSettings. */
  function deepMerge(base, patch) {
    for (const k of Object.keys(patch || {})) {
      const pv = patch[k];
      if (pv && typeof pv === 'object' && !Array.isArray(pv) &&
          base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        deepMerge(base[k], pv);
      } else {
        base[k] = pv;
      }
    }
    return base;
  }

  /** Per-app mutable state: hidden / locked / launchCount / lastUsed. */
  function stateFor(id) {
    const all = loadAppState();
    if (!all[id]) all[id] = { hidden: false, locked: false, launchCount: 0, lastUsed: 0 };
    return { all, one: all[id] };
  }

  function buildApps() {
    const all = loadAppState();
    return INSTALLED.map(a => {
      const st = all[a.id] || {};
      return {
        id: a.id,
        name: a.name,
        icon: null, // mock: always letter avatars
        system: a.system,
        hidden: !!st.hidden,
        locked: !!st.locked,
        launchCount: st.launchCount || 0,
        lastUsed: st.lastUsed || 0
      };
    });
  }

  const appsChangedCallbacks = [];
  function notifyAppsChanged() {
    const apps = buildApps();
    appsChangedCallbacks.forEach(cb => { try { cb(apps); } catch (e) { /* noop */ } });
  }

  /** Resolve a renderer-relative asset path into a fully usable URL. */
  function assetUrl(rel) {
    return new URL(rel, window.location.href).href;
  }

  function themeArtMap() {
    const art = { crystal: assetUrl('assets/art/crystal_lattice.jpg') };
    const ext = { sphere: 'jpg', cube: 'webp', pyramid: 'webp' };
    ['sphere', 'cube', 'pyramid'].forEach(shape => {
      art[shape] = {};
      ['scifi', 'math', 'golden'].forEach(theme => {
        art[shape][theme] = {
          home: assetUrl(`assets/themes/${shape}_${theme}_home.${ext[shape]}`),
          lock: assetUrl(`assets/themes/${shape}_${theme}_lock.${ext[shape]}`)
        };
      });
    });
    return art;
  }

  /* ── The mock bridge ──────────────────────────────────────────────────── */
  window.nouma = {
    __isMock: true,

    async getApps() { return buildApps(); },

    async launchApp(id) {
      const { all, one } = stateFor(id);
      one.launchCount += 1;
      one.lastUsed = Date.now();
      saveAppState(all);
      notifyAppsChanged();
      console.info('[mock-bridge] launchApp:', id);
      return true; // main process would handle the locked gate itself
    },

    async openAppInfo(id) {
      console.info('[mock-bridge] openAppInfo:', id);
    },

    async setAppHidden(id, hidden) {
      const { all, one } = stateFor(id);
      one.hidden = !!hidden;
      saveAppState(all);
      notifyAppsChanged();
    },

    async setAppLocked(id, locked) {
      const { all, one } = stateFor(id);
      one.locked = !!locked;
      saveAppState(all);
      notifyAppsChanged();
    },

    async uninstallApp(id) {
      console.info('[mock-bridge] uninstallApp (opens Windows uninstall UI):', id);
    },

    async tryWindowsHello(reason) {
      console.info('[mock-bridge] tryWindowsHello:', reason);
      return 'unavailable'; // renderer falls back to its PIN screen
    },

    async verifyIdentity(reason) {
      const r = await this.tryWindowsHello(reason);
      return r === 'ok';
    },

    async getSettings() { return loadSettings(); },

    async setSettings(patch) {
      const merged = deepMerge(loadSettings(), patch);
      saveSettings(merged);
      return merged;
    },

    async exportBackup() {
      const payload = {
        kind: 'nouma-launcher-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: loadSettings(),
        appState: loadAppState()
      };
      // Browser fallback: trigger a JSON download (Electron shows a save dialog).
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'nouma-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      return 'nouma-backup.json';
    },

    async importBackup() {
      return new Promise(resolve => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json,.json';
        input.onchange = () => {
          const file = input.files && input.files[0];
          if (!file) return resolve(false);
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const data = JSON.parse(reader.result);
              if (data.settings) saveSettings(deepMerge(loadSettings(), data.settings));
              if (data.appState) saveAppState(data.appState);
              notifyAppsChanged();
              resolve(true);
            } catch (e) {
              resolve(false);
            }
          };
          reader.onerror = () => resolve(false);
          reader.readAsText(file);
        };
        // User cancelled the picker → resolve false on window refocus.
        window.addEventListener('focus', () => setTimeout(() => resolve(false), 400), { once: true });
        input.click();
      });
    },

    async applyDesktopWallpaper(payload) {
      console.info('[mock-bridge] applyDesktopWallpaper:', JSON.stringify(payload));
      return true; // no-op in the browser
    },

    async fetchBingDaily() {
      // Mock: reuse the bundled crystal lattice as "today's" download.
      return {
        url: 'https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1',
        path: assetUrl('assets/art/crystal_lattice.jpg')
      };
    },

    async getThemeArt() { return themeArtMap(); },

    onAppsChanged(callback) {
      if (typeof callback === 'function') appsChangedCallbacks.push(callback);
    },

    async windowMinimize() { console.info('[mock-bridge] windowMinimize'); },
    async windowToggleFullscreen() {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch (e) { /* denied in some contexts — harmless */ }
    },
    async windowClose() { window.close(); },
    async quitApp() { window.close(); },

    async setAutoLaunch(enabled) {
      localStorage.setItem(LS_AUTOLAUNCH, enabled ? '1' : '0');
      return !!enabled;
    },
    async getAutoLaunch() {
      return localStorage.getItem(LS_AUTOLAUNCH) === '1';
    }
  };
})();
