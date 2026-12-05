/**
 * Archi Draft — Official Multi-Platform Release & Download Configuration
 *
 * Authoritative single source of truth for platform availability, verified build versions,
 * system requirements, distribution destinations, and cryptographic SHA-256 checksums.
 */

export const PUBLIC_DOWNLOADS_MANIFEST_URL =
  'https://archi-draft-worker.imserratex.workers.dev/api/public/downloads';

export const RELEASE_METADATA = {
  currentVersion: '1.2.0',
  buildNumber: '120',
  releaseCycle: 'v1.2.0-prod',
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
    tagline: 'Official x64 Windows workspace with system tray, auto-saved window layout, and direct CAD/PDF downloads.',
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
      'Official Windows Setup installer (.exe, zero admin UAC prompt, live in-app auto-updater, with Start Menu & Desktop shortcuts) is live. Published by Draughtsman Studio; if Windows Defender SmartScreen prompts before an Authenticode/Store signature is present, click "More info → Run anyway".',

    downloads: [
      {
        id: 'win-setup',
        label: 'Download Windows Setup v1.2.0 (.exe)',
        downloadName: 'ARCHI-DRAFT-Setup-1.2.0.exe',
        meta: '107.6 MB • Standard Per-User Installer • Draughtsman Studio',
        url: 'https://archi-draft-worker.imserratex.workers.dev/api/public/downloads/ARCHI-DRAFT-Setup-1.2.0.exe',
        checksum: '19A2B697769DD1A9B36AB23D74A13D245F9E6BA82ACB772A60469AC559157855',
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
        desc: 'Run the standard Setup wizard to install into your Windows user profile with Start Menu & Desktop shortcuts and clean uninstall support.',
      },
      {
        step: 2,
        title: 'Verify SHA-256 Checksum',
        desc: 'Optionally run `Get-FileHash ARCHI-DRAFT-Setup-1.2.0.exe -Algorithm SHA256` in PowerShell to confirm file integrity.',
      },
      {
        step: 3,
        title: 'First-Run SmartScreen Tip',
        desc: 'If Windows Defender SmartScreen displays an unrecognized app prompt on direct .exe runs, select More info → Run anyway.',
      },
    ],
  },

  {
    id: 'android',
    name: 'Android Mobile & Tablet',
    category: 'mobile',
    iconName: 'Smartphone',
    featured: true,
    tagline: 'On-site technical drawing inspection, voice notes, notifications, and mobile Razorpay checkout.',
    availability: 'coming_soon',
    availabilityLabel: 'Coming Soon · Google Play',
    availabilityBadgeColor: 'neutral',
    version: 'Pending Store Release',
    releaseDate: 'Coming Soon',
    packageIdentifier: 'com.draughtsmanstudio.archi_draft',
    architecture: 'ARM64-v8a / armeabi-v7a / x86_64',
    distributionType: 'google_play',
    statusNoticeTitle: 'Mobile Release Notice',
    statusNotice:
      'Google Play Store release is currently in preparation. Direct APK distribution is paused temporarily — request early access via the Google Play Beta track below.',

    waitlistLabel: 'Join Play Store Beta Track',

    systemRequirements: {
      minOS: 'Android 8.0 (Oreo, API 26) or higher',
      ram: '2 GB minimum (4 GB recommended for dense CAD/PDF sheets)',
      storage: '150 MB free storage',
      permissions: 'Storage (optional local exports), Microphone (optional voice notes)',
    },

    installationGuide: [
      {
        step: 1,
        title: 'Join Play Store Beta Track',
        desc: 'Submit your email above to receive a Google Play Internal Testing track invite when available.',
      },
      {
        step: 2,
        title: 'Install via Google Play',
        desc: 'Once invited, install ARCHI DRAFT directly from Google Play without sideloading APK files.',
      },
      {
        step: 3,
        title: 'Sign In & Sync',
        desc: 'Open ARCHI DRAFT and log in with your Engineer, Draughtsman, or Student account.',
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
    desc: 'Every official installer and application stream travels directly from our Cloudflare Worker & R2 vault over TLS 1.3.',
  },
  {
    title: 'Published SHA-256 Hashes',
    desc: 'Verify the official Windows Setup .exe byte-for-byte against its authoritative SHA-256 digest before execution.',
  },
  {
    title: 'Standard User Install',
    desc: 'Windows v1.2.0 runs with standard invoker permissions without requesting Administrator elevation or injecting background adware.',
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

  const resolvedVersion = String(
    windowsRelease?.version || manifest.version || RELEASE_METADATA.currentVersion,
  ).trim();
  const resolvedPublisher = String(
    windowsRelease?.publisher || manifest.publisher || RELEASE_METADATA.publisher,
  ).trim();

  if (!windowsRelease) {
    return {
      version: resolvedVersion,
      publisher: resolvedPublisher,
      platforms: basePlatforms,
    };
  }

  const sizeLabel = formatReleaseSizeLabel(windowsRelease.sizeBytes);
  const resolvedDownloadName =
    windowsRelease.downloadName || `ARCHI-DRAFT-Setup-${resolvedVersion}.exe`;
  const resolvedUrl =
    windowsRelease.url ||
    `https://archi-draft-worker.imserratex.workers.dev/api/public/downloads/${resolvedDownloadName}`;

  const platforms = basePlatforms.map((platform) => {
    if (platform.id !== 'windows') return platform;
    return {
      ...platform,
      availabilityLabel: `Live · v${resolvedVersion}`,
      version: `${resolvedVersion} (x64)`,
      statusNoticeTitle: `Production Release v${resolvedVersion}`,
      downloads: [
        {
          id: 'win-setup',
          label: `Download Windows Setup v${resolvedVersion} (.exe)`,
          downloadName: resolvedDownloadName,
          meta: `${sizeLabel} • Standard Per-User Installer • ${resolvedPublisher}`,
          url: resolvedUrl,
          checksum: windowsRelease.sha256 || platform.downloads?.[0]?.checksum || '',
          primary: true,
        },
      ],
      installationGuide: (platform.installationGuide || []).map((step) =>
        step.step === 2
          ? {
              ...step,
              desc: `Optionally run \`Get-FileHash ${resolvedDownloadName} -Algorithm SHA256\` in PowerShell to confirm file integrity.`,
            }
          : step,
      ),
    };
  });

  return {
    version: resolvedVersion,
    publisher: resolvedPublisher,
    platforms,
  };
}
