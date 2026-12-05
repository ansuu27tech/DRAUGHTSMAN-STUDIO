import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Monitor,
  Globe,
  Apple,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ArrowLeft,
  X,
  Send,
  Layers,
  FileCheck,
} from 'lucide-react';
import {
  PUBLIC_DOWNLOADS_MANIFEST_URL,
  RELEASE_METADATA,
  PLATFORM_DOWNLOADS,
  DOWNLOAD_SECURITY_PILLARS,
  applyLiveDownloadsManifest,
} from './download.config';
import './ArchiDraftDownload.css';

const ICON_MAP = {
  Smartphone,
  Monitor,
  Globe,
  Apple,
  Terminal,
};

export default function ArchiDraftDownload({ isStandalone = false, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedGuidance, setExpandedGuidance] = useState({ windows: true });
  const [modalPlatform, setModalPlatform] = useState(null);
  const [copiedHashKey, setCopiedHashKey] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'client', notes: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [liveReleaseState, setLiveReleaseState] = useState(() => ({
    version: RELEASE_METADATA.currentVersion,
    publisher: RELEASE_METADATA.publisher,
    platforms: PLATFORM_DOWNLOADS,
  }));

  React.useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(PUBLIC_DOWNLOADS_MANIFEST_URL, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setLiveReleaseState(applyLiveDownloadsManifest(PLATFORM_DOWNLOADS, data));
      })
      .catch(() => {
        // Retain static v1.2.0 fallback if offline
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalPlatform) {
        setModalPlatform(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalPlatform]);

  const toggleGuidance = (id) => {
    setExpandedGuidance((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyChecksum = (hash, key) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(hash);
      setCopiedHashKey(key);
      setTimeout(() => setCopiedHashKey(null), 2500);
    }
  };

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) return;

    try {
      const waitlist = JSON.parse(sessionStorage.getItem('archidraft_beta_waitlist') || '[]');
      waitlist.push({
        platform: modalPlatform?.name || 'General',
        ...formData,
        timestamp: new Date().toISOString(),
      });
      sessionStorage.setItem('archidraft_beta_waitlist', JSON.stringify(waitlist));
    } catch {
      // Session storage unavailable
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setModalPlatform(null);
      setFormData({ name: '', email: '', role: 'client', notes: '' });
    }, 2600);
  };

  const filteredPlatforms = liveReleaseState.platforms.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  return (
    <section
      className={`ad-download-root ${isStandalone ? 'ad-download-root--standalone' : ''}`}
      id="ad-download"
      aria-label="Archi Draft Multi-Platform Download Center"
    >
      <div className="ad-download-bg-grid" aria-hidden="true" />
      <div className="ad-download-radial-glow" aria-hidden="true" />

      <div className="ad-download-container">
        {/* Navigation Bar & Telemetry Status */}
        <div className="ad-download-nav-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="ad-download-back-btn"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('home');
                } else {
                  window.location.assign('/');
                }
              }}
              aria-label="Return to Draughtsman Studio Homepage"
            >
              <ArrowLeft size={14} />
              <span>RETURN TO STUDIO</span>
            </button>
            {isStandalone && (
              <button
                type="button"
                className="ad-download-back-btn"
                style={{ opacity: 0.85 }}
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('archi-draft');
                  } else {
                    window.location.assign('#archi-draft');
                  }
                }}
                aria-label="Return to Archi Draft Product Overview"
              >
                <span>Product Overview</span>
              </button>
            )}
          </div>

          <div className="ad-download-audit-badge">
            <span className="ad-live-dot" aria-hidden="true" />
            <span>Official Build Registry // v{liveReleaseState.version} Production</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="ad-download-hero">
          <div className="ad-download-eyebrow">
            <span>OFFICIAL DISTRIBUTION GATEWAY</span>
            <span>//</span>
            <span>WINDOWS • WEB • ANDROID</span>
          </div>

          <h1 className="ad-download-title">
            ARCHI DRAFT — OFFICIAL DOWNLOAD CENTER.
          </h1>

          <p className="ad-download-lead">
            Download the verified ARCHI DRAFT installer for Windows Desktop (v{liveReleaseState.version}) published by Draughtsman Studio or explore upcoming Android, iOS, and macOS releases connected to Draughtsman Studio production infrastructure.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="ad-download-filters-bar" role="tablist" aria-label="Filter platforms">
          {[
            { id: 'all', label: `All Platforms (${liveReleaseState.platforms.length})` },
            { id: 'desktop', label: 'Desktop (Windows & macOS)' },
            { id: 'mobile', label: 'Mobile (Android & iOS)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === tab.id}
              className={`ad-filter-btn ${activeCategory === tab.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Supported Platform Cards Grid */}
        <div className="ad-platform-cards-grid">
          {filteredPlatforms.map((platform) => {
            const Icon = ICON_MAP[platform.iconName] || Smartphone;
            const isExpanded = !!expandedGuidance[platform.id];
            const downloads = Array.isArray(platform.downloads) ? platform.downloads : [];

            return (
              <motion.article
                key={platform.id}
                className={`ad-platform-card ${platform.featured ? 'ad-platform-card--featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
              >
                {/* Header */}
                <div className="ad-card-header">
                  <div className="ad-platform-icon-wrap" aria-hidden="true">
                    <Icon size={24} />
                  </div>

                  <span className={`ad-status-pill ad-status-pill--${platform.availabilityBadgeColor}`}>
                    {platform.availabilityLabel}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="ad-card-platform-name">{platform.name}</h3>
                <p className="ad-card-tagline">{platform.tagline}</p>

                {/* Metadata List */}
                <div className="ad-card-meta-list">
                  <div className="ad-meta-row">
                    <span className="ad-meta-label">Version</span>
                    <span className="ad-meta-value">{platform.version}</span>
                  </div>
                  <div className="ad-meta-row">
                    <span className="ad-meta-label">Architecture</span>
                    <span className="ad-meta-value">{platform.architecture}</span>
                  </div>
                  <div className="ad-meta-row">
                    <span className="ad-meta-label">Identifier</span>
                    <span className="ad-meta-value ad-meta-value--identifier">
                      {platform.packageIdentifier}
                    </span>
                  </div>
                </div>

                {/* Status Notice */}
                {platform.statusNotice && (
                  <div className="ad-card-status-notice">
                    <strong>{platform.statusNoticeTitle || 'Status'}:</strong> {platform.statusNotice}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="ad-card-actions">
                  {downloads.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      download={item.downloadName || true}
                      className={item.primary ? 'ad-primary-action-btn' : 'ad-secondary-action-btn'}
                      aria-label={item.label}
                    >
                      <Download size={16} />
                      <span>{item.label}</span>
                    </a>
                  ))}

                  {platform.webAccessDetails?.isPubliclyLaunched && platform.webAccessDetails?.launchUrl && (
                    <>
                      <a
                        href={platform.webAccessDetails.launchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ad-primary-action-btn"
                        aria-label={platform.webAccessDetails.launchButtonText}
                      >
                        <ExternalLink size={16} />
                        <span>{platform.webAccessDetails.launchButtonText}</span>
                      </a>

                      <button
                        type="button"
                        className="ad-secondary-action-btn"
                        onClick={() => {
                          if (onNavigate) onNavigate('archi-draft');
                          setTimeout(() => {
                            document.getElementById('ad-interface')?.scrollIntoView({ behavior: 'smooth' });
                          }, 150);
                        }}
                      >
                        <Layers size={15} />
                        <span>Inspect Workstation Tour</span>
                      </button>
                    </>
                  )}

                  {platform.waitlistLabel && (
                    <button
                      type="button"
                      className="ad-secondary-action-btn"
                      onClick={() => setModalPlatform(platform)}
                    >
                      <Send size={14} />
                      <span>{platform.waitlistLabel}</span>
                    </button>
                  )}

                  {platform.disabledActionLabel && (
                    <button
                      type="button"
                      className="ad-disabled-action-btn"
                      disabled
                      aria-disabled="true"
                    >
                      <Terminal size={14} />
                      <span>{platform.disabledActionLabel}</span>
                    </button>
                  )}

                  {/* Expand Guidance & Checksum Drawer Button */}
                  <button
                    type="button"
                    className="ad-guidance-toggle-btn"
                    onClick={() => toggleGuidance(platform.id)}
                    aria-expanded={isExpanded}
                  >
                    <span>
                      {isExpanded ? 'Hide Specs & Checksums' : 'Specs, Guide & SHA-256'}
                    </span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {/* Expandable Drawer: System Specs, Guide & SHA-256 Checksums */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      className="ad-card-drawer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="ad-drawer-section-title">
                        <FileCheck size={14} />
                        <span>System Requirements</span>
                      </div>
                      <div className="ad-req-list">
                        <div className="ad-req-item">
                          <strong>Operating System:</strong> {platform.systemRequirements.minOS}
                        </div>
                        {platform.systemRequirements.ram && (
                          <div className="ad-req-item">
                            <strong>Memory (RAM):</strong> {platform.systemRequirements.ram}
                          </div>
                        )}
                        {platform.systemRequirements.storage && (
                          <div className="ad-req-item">
                            <strong>Storage:</strong> {platform.systemRequirements.storage}
                          </div>
                        )}
                        {platform.systemRequirements.browsers && (
                          <div className="ad-req-item">
                            <strong>Browsers:</strong> {platform.systemRequirements.browsers}
                          </div>
                        )}
                        {platform.systemRequirements.permissions && (
                          <div className="ad-req-item">
                            <strong>Privileges:</strong> {platform.systemRequirements.permissions}
                          </div>
                        )}
                      </div>

                      {platform.installationGuide && platform.installationGuide.length > 0 && (
                        <>
                          <div className="ad-drawer-section-title" style={{ marginTop: '1rem' }}>
                            <Clock size={14} />
                            <span>Installation Guidance</span>
                          </div>
                          <div className="ad-step-list">
                            {platform.installationGuide.map((step) => (
                              <div key={step.step} className="ad-step-item">
                                <div className="ad-step-num">{step.step}</div>
                                <div className="ad-step-content">
                                  <h5>{step.title}</h5>
                                  <p>{step.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {downloads.some((d) => d.checksum) && (
                        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                          <small style={{ fontFamily: 'var(--ad-font-mono)', fontSize: '0.65rem', color: '#94A3B8', textTransform: 'uppercase' }}>
                            Authoritative Release Checksums (SHA-256)
                          </small>
                          {downloads.filter((d) => d.checksum).map((item) => (
                            <div key={item.id} style={{ marginTop: '0.55rem' }}>
                              <div style={{ fontSize: '0.72rem', color: '#E2E8F0', marginBottom: '0.2rem' }}>
                                {item.label} <span style={{ color: '#94A3B8' }}>({item.meta})</span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <code style={{ fontSize: '0.66rem', color: '#C5A059', wordBreak: 'break-all', background: 'rgba(0,0,0,0.5)', padding: '0.35rem 0.55rem', borderRadius: '4px', flex: 1 }}>
                                  {item.checksum}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => copyChecksum(item.checksum, item.id)}
                                  style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer', padding: '0.35rem' }}
                                  title="Copy SHA-256 Checksum"
                                  aria-label={`Copy SHA-256 Checksum for ${item.label}`}
                                >
                                  {copiedHashKey === item.id ? <Check size={14} color="#34D399" /> : <Copy size={14} />}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Security & Integrity Architecture Section */}
        <div className="ad-download-security-section">
          <div className="ad-security-header">
            <h2 className="ad-security-title">Distribution Security &amp; Integrity</h2>
            <p className="ad-security-lead">
              Architectural blueprints contain sensitive structural and client data. We enforce strict cryptographic provenance across all distribution endpoints.
            </p>
          </div>

          <div className="ad-security-pillars-grid">
            {DOWNLOAD_SECURITY_PILLARS.map((pillar, idx) => (
              <div key={idx} className="ad-pillar-card">
                <div className="ad-pillar-icon" aria-hidden="true">
                  <ShieldCheck size={28} />
                </div>
                <h4 className="ad-pillar-title">{pillar.title}</h4>
                <p className="ad-pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Beta Track / Early Access Modal */}
      <AnimatePresence>
        {modalPlatform && (
          <div className="ad-modal-backdrop" onClick={() => setModalPlatform(null)}>
            <motion.div
              className="ad-modal-dialog"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className="ad-modal-close-btn"
                onClick={() => setModalPlatform(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <span className="ad-status-pill ad-status-pill--accent">TESTING TRACK ACCESS</span>
              </div>

              <h3 className="ad-modal-title">{modalPlatform.name} — Track Enrollment</h3>

              <p className="ad-modal-desc">
                Submit your studio email to request access to the testing track for {modalPlatform.name}.
              </p>

              {formSubmitted ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--color-accent, #C5A059)' }}>
                  <CheckCircle2 size={42} style={{ margin: '0 auto 1rem auto' }} />
                  <h4 style={{ color: '#FFF', marginBottom: '0.5rem' }}>Request Logged</h4>
                  <p style={{ fontSize: '0.85rem', color: '#A09E96', lineHeight: 1.5 }}>
                    Your request for <strong>{formData.email}</strong> has been recorded. Our engineering team can also be reached directly at{' '}
                    <strong>{RELEASE_METADATA.supportEmail}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit}>
                  <div className="ad-form-field">
                    <label className="ad-form-label" htmlFor="beta-name">Your Full Name</label>
                    <input
                      id="beta-name"
                      type="text"
                      required
                      placeholder="e.g. Ar. Rajesh Kumar"
                      className="ad-form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="ad-form-field">
                    <label className="ad-form-label" htmlFor="beta-email">Work / Studio Email</label>
                    <input
                      id="beta-email"
                      type="email"
                      required
                      placeholder="name@studio.com"
                      className="ad-form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="ad-form-field">
                    <label className="ad-form-label" htmlFor="beta-role">Ecosystem Role</label>
                    <select
                      id="beta-role"
                      className="ad-form-select"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    >
                      <option value="client">Client / Project Engineer (Approvals &amp; Redlines)</option>
                      <option value="draughtsman">Architectural Draughtsman (DWG Production)</option>
                      <option value="student">Student / Apprentice Guild (Training)</option>
                      <option value="admin">Studio Administrator</option>
                    </select>
                  </div>

                  <div className="ad-form-field">
                    <label className="ad-form-label" htmlFor="beta-device">Device Model / OS Version</label>
                    <input
                      id="beta-device"
                      type="text"
                      placeholder="e.g. iPad Pro M2 (iPadOS 18) / ThinkPad X1 (Win 11)"
                      className="ad-form-input"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="ad-modal-submit-btn">
                    <Send size={15} style={{ display: 'inline', marginRight: '6px' }} />
                    <span>Submit Request</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
