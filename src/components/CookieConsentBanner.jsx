import React, { useState, useEffect } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { readCookieConsent, saveCookieConsent } from '../lib/cookieConsent';

/**
 * DPDP Act, 2023 Compliant Cookie & Browser Storage Consent Manager
 *
 * - Zero dark patterns: "Essential Only", "Customize", and "Accept All" share clear visibility.
 * - Effortless withdrawal (DPDP Sec. 6(4)): Re-opens anytime via `ds:open-cookie-settings`.
 * - Non-colliding placement: Bottom-left desktop card (clear of bottom-center CommandBar
 *   and bottom-right PixmintBot), elevated above mobile navigation on narrow screens.
 */
const CookieConsentBanner = ({ onNavigate, deferUntilReady = false }) => {
  const [existingConsent, setExistingConsent] = useState(() => readCookieConsent());
  const [isOpen, setIsOpen] = useState(() => !readCookieConsent());
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [functionalEnabled, setFunctionalEnabled] = useState(() => {
    const saved = readCookieConsent();
    return saved ? saved.functional : false;
  });

  useEffect(() => {
    const handleOpenSettings = () => {
      const latest = readCookieConsent();
      setExistingConsent(latest);
      setFunctionalEnabled(latest ? latest.functional : false);
      setIsCustomizing(true);
      setIsOpen(true);
    };

    const handleConsentUpdated = (event) => {
      if (event?.detail) {
        setExistingConsent(event.detail);
      } else {
        setExistingConsent(readCookieConsent());
      }
    };

    window.addEventListener('ds:open-cookie-settings', handleOpenSettings);
    window.addEventListener('ds:cookie-consent-updated', handleConsentUpdated);
    return () => {
      window.removeEventListener('ds:open-cookie-settings', handleOpenSettings);
      window.removeEventListener('ds:cookie-consent-updated', handleConsentUpdated);
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !existingConsent) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsCustomizing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, existingConsent]);

  if (!isOpen || (deferUntilReady && !existingConsent)) {
    return null;
  }

  const handlePolicyLink = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    if (onNavigate) {
      onNavigate(slug);
    } else {
      window.location.assign(`/${slug}`);
    }
  };

  const handleEssentialOnly = () => {
    const record = saveCookieConsent({ functional: false });
    setExistingConsent(record);
    setFunctionalEnabled(false);
    setIsCustomizing(false);
    setIsOpen(false);
  };

  const handleAcceptAll = () => {
    const record = saveCookieConsent({ functional: true });
    setExistingConsent(record);
    setFunctionalEnabled(true);
    setIsCustomizing(false);
    setIsOpen(false);
  };

  const handleSaveCustom = () => {
    const record = saveCookieConsent({ functional: functionalEnabled });
    setExistingConsent(record);
    setIsCustomizing(false);
    setIsOpen(false);
  };

  return (
    <>
      <style>{`
        .ds-dpdp-banner {
          position: fixed;
          bottom: 1.25rem;
          left: 1.25rem;
          width: min(440px, calc(100vw - 2rem));
          z-index: 1100;
          background: rgba(15, 18, 24, 0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(198, 169, 105, 0.35);
          border-radius: 14px;
          padding: 1.15rem 1.25rem;
          color: #E2E8F0;
          font-family: var(--font-body, system-ui, -apple-system, sans-serif);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.04) inset;
          animation: dsDpdpSlideUp 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes dsDpdpSlideUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 960px) {
          .ds-dpdp-banner {
            left: 0.85rem;
            right: 0.85rem;
            bottom: 5.75rem;
            width: auto;
          }
        }
        .ds-dpdp-link {
          color: #C6A969;
          text-decoration: underline;
          text-underline-offset: 2px;
          font-weight: 600;
        }
        .ds-dpdp-link:hover {
          color: #E2C98A;
        }
        .ds-dpdp-btn {
          flex: 1 1 auto;
          padding: 0.62rem 0.85rem;
          border-radius: 8px;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.18s ease;
          text-align: center;
          font-family: inherit;
        }
        .ds-dpdp-btn--outline {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(203, 213, 225, 0.32);
          color: #F8FAFC;
        }
        .ds-dpdp-btn--outline:hover {
          border-color: #C6A969;
          color: #C6A969;
          background: rgba(198, 169, 105, 0.08);
        }
        .ds-dpdp-btn--primary {
          background: #C6A969;
          border: 1px solid #C6A969;
          color: #0B0D11;
        }
        .ds-dpdp-btn--primary:hover {
          background: #D7BC81;
          border-color: #D7BC81;
        }
      `}</style>

      <aside
        className="ds-dpdp-banner"
        role="region"
        aria-label="DPDP Act Cookie and Data Privacy Notice"
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.55rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={17} style={{ color: '#C6A969', flexShrink: 0 }} />
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                color: '#F8FAFC',
              }}
            >
              Privacy &amp; Cookie Notice (DPDP Act)
            </span>
          </div>

          {existingConsent && (
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsCustomizing(false);
              }}
              aria-label="Close Cookie Preferences"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Body Copy */}
        <p
          style={{
            fontSize: '0.8rem',
            lineHeight: 1.55,
            color: '#CBD5E1',
            margin: '0 0 0.75rem 0',
          }}
        >
          We use strictly necessary security storage (Cloudflare anti-bot &amp; spam protection) and, with your consent,
          functional UI storage to remember your theme preference. Zero ad trackers are used. Review our{' '}
          <a href="/cookie-policy" onClick={(e) => handlePolicyLink(e, 'cookie-policy')} className="ds-dpdp-link">
            Cookie Policy
          </a>
          ,{' '}
          <a href="/privacy" onClick={(e) => handlePolicyLink(e, 'privacy')} className="ds-dpdp-link">
            Privacy Policy
          </a>
          , and{' '}
          <a href="/terms" onClick={(e) => handlePolicyLink(e, 'terms')} className="ds-dpdp-link">
            Terms &amp; Conditions
          </a>
          .
        </p>

        {/* Granular Customization Drawer */}
        {isCustomizing && (
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '0.75rem 0.85rem',
              marginBottom: '0.8rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div>
                <div style={{ fontWeight: 700, color: '#F8FAFC' }}>Strictly Necessary &amp; Security</div>
                <div style={{ color: '#94A3B8', fontSize: '0.72rem', lineHeight: 1.4 }}>
                  Cloudflare bot defense, anti-spam cooldown, and consent receipt.
                </div>
              </div>
              <span
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  color: '#34D399',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '4px',
                  padding: '2px 6px',
                  whiteSpace: 'nowrap',
                }}
              >
                ALWAYS ACTIVE
              </span>
            </div>

            <label
              htmlFor="ds-functional-storage-toggle"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '0.75rem',
                cursor: 'pointer',
                paddingTop: '0.55rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: '#F8FAFC' }}>Functional UI Preferences</div>
                <div style={{ color: '#94A3B8', fontSize: '0.72rem', lineHeight: 1.4 }}>
                  Persists your Dark / Light architectural theme across visits.
                </div>
              </div>
              <input
                id="ds-functional-storage-toggle"
                type="checkbox"
                checked={functionalEnabled}
                onChange={(e) => setFunctionalEnabled(e.target.checked)}
                style={{
                  width: '17px',
                  height: '17px',
                  accentColor: '#C6A969',
                  cursor: 'pointer',
                  marginTop: '2px',
                  flexShrink: 0,
                }}
              />
            </label>

            {existingConsent?.updatedAt && (
              <div style={{ fontSize: '0.68rem', color: '#64748B', fontFamily: 'monospace' }}>
                Last recorded: {new Date(existingConsent.updatedAt).toLocaleDateString('en-IN')} (
                {existingConsent.functional ? 'All Enabled' : 'Essential Only'})
              </div>
            )}
          </div>
        )}

        {/* Equal-Prominence Action Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" onClick={handleEssentialOnly} className="ds-dpdp-btn ds-dpdp-btn--outline">
            Essential Only
          </button>

          {!isCustomizing ? (
            <button
              type="button"
              onClick={() => setIsCustomizing(true)}
              className="ds-dpdp-btn ds-dpdp-btn--outline"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
            >
              <SlidersHorizontal size={13} />
              <span>Customize</span>
            </button>
          ) : (
            <button type="button" onClick={handleSaveCustom} className="ds-dpdp-btn ds-dpdp-btn--outline">
              Save Choice
            </button>
          )}

          <button type="button" onClick={handleAcceptAll} className="ds-dpdp-btn ds-dpdp-btn--primary">
            Accept All
          </button>
        </div>
      </aside>
    </>
  );
};

export default CookieConsentBanner;
