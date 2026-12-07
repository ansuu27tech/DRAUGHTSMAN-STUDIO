/**
 * Archi Draft — Official Multi-Platform Release & Download Configuration
 *
 * Authoritative single source of truth for platform availability, verified build versions,
 * system requirements, and official draughtsmanstudio.com distribution endpoints.
 */

export const PUBLIC_STUDIO_DOWNLOAD_ORIGIN = 'https://archidraft.draughtsmanstudio.com';

export const PUBLIC_DOWNLOADS_MANIFEST_URL =
  'https://archidraft.draughtsmanstudio.com/api/public/downloads';

export const FALLBACK_DOWNLOADS_MANIFEST_URL =
  'https://archi-draft-worker.imserratex.workers.dev/api/public/downloads';

export function resolvePublicDownloadUrl(filename) {
  const safeName = encodeURIComponent(String(filename || '').trim());
  if (
    typeof window !== 'undefined' &&
    window.location &&
    window.location.hostname.endsWith('draughtsmanstudio.com')
  ) {
    return `${window.location.origin}/downloads/${safeName}`;
  }
  return `${PUBLIC_STUDIO_DOWNLOAD_ORIGIN}/downloads/${safeName}`;
}

export const RELEASE_METADATA = {
  currentVersion: '1.3.1',
  buildNumber: '131',
  releaseCycle: 'v1.3.1-prod',
  lastAuditDate: 'December 2026',
  repositoryUrl: 'https://github.com/pixelmint-studio-mvs/Archidraft',
  developerOrganization: 'Draughtsman Studio',
  publisher: 'DRAUGHTSMAN STUDIO',
  supportEmail: 'support@draughtsmanstudio.com',
  betaProgramEmail: 'support@draughtsmanstudio.com',
  webPortalUrl: 'https://archidraft-app.pages.dev/#/landing',
  microsoftStoreId: '9N4SB28DL6BD',
};

export const PLATFORM_DOWNLOADS = [
  {
    id: 'windows',
    name: 'Windows Desktop',
    category: 'desktop',
    iconName: 'Monitor',
    featured: true,
    tagline:
      'Official x64 Windows workspace with system tray, auto-saved window layout, and direct CAD/PDF downloads.',
    availability: 'available',
    availabilityLabel: 'Live · v1.2.0',
    availabilityBadgeColor: 'emerald',
    version: '1.2.0 (x64)',
    releaseDate: 'December 2026',
    packageIdentifier: 'DRAUGHTSMANSTUDIO.ARCHIDRAFT',
    architecture: 'x64 (Windows 10 / 11)',
    distributionType: 'installer',
    statusNoticeTitle: 'Production Release v1.2.0',
    statusNotice:
      'Official Windows Setup installer (.exe, standard user install with no admin UAC prompt, live in-app auto-updater, and Start Menu & Desktop shortcuts) published by Draughtsman Studio.',

    downloads: [
      {
        id: 'win-setup',
        label: 'Download Windows Setup v1.2.0 (.exe)',
        downloadName: 'ARCHI-DRAFT-Setup-1.2.0.exe',
        meta: '107.6 MB • Standard Per-User Installer • Draughtsman Studio',
        url: `${PUBLIC_STUDIO_DOWNLOAD_ORIGIN}/downloads/ARCHI-DRAFT-Setup-1.2.0.exe`,
        primary: true,
      },
    ],

    systemRequirements: {
      minOS: 'Windows 10 64-bit (1809+) or Windows 11',
      ram: '4 GB minimum (8 GB recommended for multi-sheet BIM/CAD viewers)',
      storage: '300 MB free SSD space',
      permissions: 'Standard user privileges (no Administrator UAC elevation required)',
    },

    installationGuide: [
      {
        step: 1,
        title: 'Download Windows Setup (.exe)',
        desc: 'Click the download button above to save the official setup installer directly from draughtsmanstudio.com.',
      },
      {
        step: 2,
        title: 'Launch Setup Wizard',
        desc: 'Open the downloaded .exe to install into your Windows user profile with Start Menu & Desktop shortcuts. If Windows SmartScreen prompts, click More info → Run anyway.',
      },
      {
        step: 3,
        title: 'Sign In & Sync',
        desc: 'Launch ARCHI DRAFT and sign in with your Engineer, Draughtsman, Student, or Admin credentials.',
      },
    ],
  },

  {
    id: 'android',
    name: 'Android Mobile & Tablet',
    category: 'mobile',
    iconName: 'Smartphone',
    featured: true,
    tagline:
      'On-site technical drawing inspection, instant phone notifications, voice notes, and mobile Razorpay checkout.',
    availability: 'available',
    availabilityLabel: 'Live · v1.3.1',
    availabilityBadgeColor: 'emerald',
    version: '1.3.1 (Universal APK)',
    releaseDate: 'December 2026',
    packageIdentifier: 'com.draughtsmanstudio.archi_draft',
    architecture: 'ARM64-v8a / armeabi-v7a / x86_64',
    distributionType: 'apk',
    statusNoticeTitle: 'Production Release v1.3.1',
    statusNotice:
      'Official signed Android application by DRAUGHTSMAN STUDIO served directly from draughtsmanstudio.com, with instant phone notifications, full CAD/PDF workflows, and mobile Razorpay checkout.',

    waitlistLabel: null,
    downloads: [
      {
        id: 'android-apk',
        label: 'Download Android APK v1.3.1 (.apk)',
        downloadName: 'ARCHI-DRAFT-Android-1.3.1.apk',
        meta: '76.3 MB • Signed Android APK • DRAUGHTSMAN STUDIO',
        url: `${PUBLIC_STUDIO_DOWNLOAD_ORIGIN}/downloads/ARCHI-DRAFT-Android-1.3.1.apk`,
        primary: true,
      },
    ],

    systemRequirements: {
      minOS: 'Android 7.0 (Nougat, API 24) or higher',
      ram: '2 GB minimum (4 GB recommended for dense CAD/PDF sheets)',
      storage: '150 MB free storage',
      permissions: 'Notifications (real-time studio alerts), Microphone (optional voice notes)',
    },

    installationGuide: [
      {
        step: 1,
        title: 'Download Official Android App',
        desc: 'Tap the official download button above to save the signed Android package from draughtsmanstudio.com.',
      },
      {
        step: 2,
        title: 'Confirm Android Install Prompt',
        desc: 'Open the downloaded .apk from your notifications or Downloads folder and allow installation from your browser if prompted.',
      },
      {
        step: 3,
        title: 'Allow Notifications & Sign In',
        desc: 'Allow phone notifications on first launch to receive instant registration approval and project review alerts.',
      },
    ],
  },

  {
    id: 'ios',
    name: 'Apple iOS & iPadOS',
    category: 'mobile',
    iconName: 'Apple',
    tagline: 'Field drawing review optimized for iPhone and Apple Pencil on iPad Pro.',
    availability: 'coming_soon',
    availabilityLabel: 'Upcoming (Roadmap)',
    availabilityBadgeColor: 'neutral',
    version: 'Planned',
    releaseDate: 'Roadmap 2027',
    packageIdentifier: 'com.draughtsmanstudio.archidraft.ios',
    architecture: 'Apple Silicon (iPhone & iPadOS)',
    distributionType: 'app_store',
    statusNoticeTitle: 'Apple Pipeline',
    statusNotice:
      'iOS & iPadOS builds are scheduled following Windows Store publication. iPad/iPhone users can access the full workspace immediately via Safari on Web Workstation.',
    waitlistLabel: 'Join TestFlight Waitlist',

    systemRequirements: {
      minOS: 'iOS 16.0 / iPadOS 16.0 or higher',
      ram: '4 GB unified memory or higher',
    },

    installationGuide: [
      {
        step: 1,
        title: 'Use Web Workstation Today',
        desc: 'Safari 16+ runs the Web Workstation cleanly without waiting for TestFlight approval.',
      },
      {
        step: 2,
        title: 'Register for TestFlight',
        desc: 'Submit your email above to receive an invite when iOS builds open.',
      },
    ],
  },

  {
    id: 'macos',
    name: 'Apple macOS',
    category: 'desktop',
    iconName: 'Terminal',
    tagline: 'Native desktop workspace for Apple Silicon Mac Studio and MacBook Pro workstations.',
    availability: 'coming_soon',
    availabilityLabel: 'Planned Roadmap',
    availabilityBadgeColor: 'neutral',
    version: 'Planned',
    releaseDate: 'Roadmap 2027',
    packageIdentifier: 'com.draughtsmanstudio.archidraft.macos',
    architecture: 'Universal Binary (Apple Silicon & Intel)',
    distributionType: 'dmg_and_app_store',
    statusNoticeTitle: 'macOS Roadmap',
    statusNotice:
      'Dedicated macOS packaging follows Windows Microsoft Store rollout. Mac users can launch Web Workstation immediately in Safari, Chrome, or Edge.',
    disabledActionLabel: 'Use Web Workstation (macOS App Planned)',

    systemRequirements: {
      minOS: 'macOS 13.0 (Ventura) or newer',
      ram: '8 GB unified memory minimum',
    },

    installationGuide: [
      {
        step: 1,
        title: 'Instant Browser Access on Mac',
        desc: 'Open Web Workstation in Chrome, Edge, or Safari for immediate full access on macOS.',
      },
    ],
  },
];

export const DOWNLOAD_SECURITY_PILLARS = [
  {
    title: 'HTTPS & TLS 1.3 Delivery',
    desc: 'Every official desktop and mobile package streams directly from draughtsmanstudio.com over encrypted TLS 1.3.',
  },
  {
    title: 'Official Studio Provenance',
    desc: 'All Windows and Android builds are compiled and release-signed directly by Draughtsman Studio with zero third-party ad SDKs.',
  },
  {
    title: 'Standard User Install',
    desc: 'Windows runs cleanly with standard user permissions without requesting Administrator elevation or background bloatware.',
  },
  {
    title: 'Role Isolation & Encryption',
    desc: 'CAD files are encrypted at rest (AES-256) on Cloudflare R2 with strict Firebase Authentication and DPDP Act 2023 safeguards.',
  },
];

export function formatReleaseSizeLabel(sizeBytes) {
  const numeric = Number(sizeBytes);
  if (!Number.isFinite(numeric) || numeric <= 0) return '107.6 MB';
  return `${(numeric / (1024 * 1024)).toFixed(1)} MB`;
}

export function applyLiveDownloadsManifest(basePlatforms, manifest) {
  if (!manifest || !Array.isArray(manifest.releases) || !manifest.releases.length) {
    return {
      version: RELEASE_METADATA.currentVersion,
      publisher: RELEASE_METADATA.publisher,
      platforms: basePlatforms,
    };
  }

  const windowsRelease =
    manifest.releases.find(
      (r) =>
        String(r.platform || '').toLowerCase() === 'windows' &&
        String(r.variant || '').toLowerCase().includes('installer'),
    ) ||
    manifest.releases.find((r) => String(r.platform || '').toLowerCase() === 'windows');

  const androidRelease = manifest.releases.find(
    (r) => String(r.platform || '').toLowerCase() === 'android',
  );

  const resolvedVersion = String(
    androidRelease?.version ||
      windowsRelease?.version ||
      manifest.version ||
      RELEASE_METADATA.currentVersion,
  ).trim();
  const resolvedPublisher = String(
    windowsRelease?.publisher ||
      androidRelease?.publisher ||
      manifest.publisher ||
      RELEASE_METADATA.publisher,
  ).trim();

  if (!windowsRelease && !androidRelease) {
    return {
      version: resolvedVersion,
      publisher: resolvedPublisher,
      platforms: basePlatforms,
    };
  }

  const platforms = basePlatforms.map((platform) => {
    if (platform.id === 'windows' && windowsRelease) {
      const winVer = String(windowsRelease.version || '1.2.0').trim();
      const sizeLabel = formatReleaseSizeLabel(windowsRelease.sizeBytes);
      const resolvedDownloadName =
        windowsRelease.downloadName || `ARCHI-DRAFT-Setup-${winVer}.exe`;
      const resolvedUrl = resolvePublicDownloadUrl(
        windowsRelease.slug || resolvedDownloadName,
      );
      return {
        ...platform,
        availabilityLabel: `Live · v${winVer}`,
        version: `${winVer} (x64)`,
        statusNoticeTitle: `Production Release v${winVer}`,
        downloads: [
          {
            id: 'win-setup',
            label: `Download Windows Setup v${winVer} (.exe)`,
            downloadName: resolvedDownloadName,
            meta: `${sizeLabel} • Standard Per-User Installer • ${resolvedPublisher}`,
            url: resolvedUrl,
            primary: true,
          },
        ],
      };
    }

    if (platform.id === 'android' && androidRelease) {
      const apkVer = String(androidRelease.version || resolvedVersion).trim();
      const apkPub = String(androidRelease.publisher || resolvedPublisher).trim();
      const apkSizeLabel = formatReleaseSizeLabel(androidRelease.sizeBytes);
      const apkDownloadName =
        androidRelease.downloadName || `ARCHI-DRAFT-Android-${apkVer}.apk`;
      const apkUrl = resolvePublicDownloadUrl(
        androidRelease.slug || apkDownloadName,
      );
      return {
        ...platform,
        availability: 'available',
        availabilityLabel: `Live · v${apkVer}`,
        availabilityBadgeColor: 'emerald',
        version: `${apkVer} (Universal APK)`,
        releaseDate: 'December 2026',
        distributionType: 'apk',
        statusNoticeTitle: `Production Release v${apkVer}`,
        statusNotice: `Official signed Android application by ${apkPub} served directly from draughtsmanstudio.com, with instant phone notifications, full CAD/PDF workflows, and mobile Razorpay checkout.`,
        waitlistLabel: null,
        downloads: [
          {
            id: 'android-apk',
            label: `Download Android APK v${apkVer} (.apk)`,
            downloadName: apkDownloadName,
            meta: `${apkSizeLabel} • Signed Android APK • ${apkPub}`,
            url: apkUrl,
            primary: true,
          },
        ],
        systemRequirements: {
          ...platform.systemRequirements,
          minOS: 'Android 7.0 (Nougat, API 24) or higher',
        },
        installationGuide: [
          {
            step: 1,
            title: 'Download Official APK (.apk)',
            desc: `Tap "Download Android APK v${apkVer}" above to save the signed package directly from draughtsmanstudio.com.`,
          },
          {
            step: 2,
            title: 'Confirm Android Install Prompt',
            desc: 'Open the downloaded .apk from your notification bar or Files app and allow installation if prompted by Android.',
          },
          {
            step: 3,
            title: 'Allow Notifications & Sign In',
            desc: 'Allow phone notifications on launch so you receive instant alerts when Admin approves your registration or reviews drawings.',
          },
        ],
      };
    }

    return platform;
  });

  return {
    version: resolvedVersion,
    publisher: resolvedPublisher,
    platforms,
  };
}
