import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Shield,
  FileText,
  UserX,
  Award,
  Bot,
  Lock,
  CheckCircle2,
  HardHat,
  RefreshCw,
  CreditCard,
  Cookie,
  SlidersHorizontal,
} from 'lucide-react';
import {
  SUPPORT_EMAIL,
  GRIEVANCE_EMAIL,
  STUDIO_WEBSITE,
  PIXELMINT_WEBSITE,
  resolveLegalViewFromToken,
} from './archidraft.config';

const LEGAL_DOCS = [
  {
    id: 'terms',
    title: 'Terms and Conditions',
    icon: FileText,
    summary: 'Governing contractual terms across draughtsmanstudio.com and the Archi Draft platform.',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy & DPDP Notice',
    icon: Shield,
    summary: 'Digital Personal Data Protection Act, 2023 notice, Data Principal rights, processors, and grievance redressal.',
  },
  {
    id: 'cookie-policy',
    title: 'Cookie & Local Storage Policy',
    icon: Cookie,
    summary: 'DPDP Act 2023 browser storage inventory, zero third-party ad tracking, and 1-click consent withdrawal.',
  },
  {
    id: 'ai-disclaimer',
    title: 'Pixmint Bot & AI Usage Disclaimer',
    icon: Bot,
    summary: 'Informational boundaries and mandatory human-in-the-loop verification before construction or filing.',
  },
  {
    id: 'engineering-disclaimer',
    title: 'Architectural & Engineering Disclaimer',
    icon: HardHat,
    summary: 'Licensed Architect/Engineer of Record responsibility, NBC 2016 compliance, and site execution boundaries.',
  },
  {
    id: 'ip-policy',
    title: 'CAD Ownership & IP Framework',
    icon: Lock,
    summary: 'Indian Copyright Act, 1957 protection for briefs, uploaded files, and milestone deliverable rights.',
  },
  {
    id: 'revision-policy',
    title: 'Project Revision & Correction Policy',
    icon: RefreshCw,
    summary: 'Two (2) included contractual revision rounds per standard brief and 7-day consolidated review window.',
  },
  {
    id: 'refund-policy',
    title: 'Subscription, Cancellation & Refund Policy',
    icon: CreditCard,
    summary: 'Annual portal memberships via Razorpay, pre-assignment/in-progress milestone refunds, and course eligibility.',
  },
  {
    id: 'verification-policy',
    title: 'Certificate Verification Policy',
    icon: Award,
    summary: 'Cryptographic credential validation, privacy-minimized public lookup, and revocation governance.',
  },
  {
    id: 'deletion',
    title: 'Account & Data Erasure Protocol',
    icon: UserX,
    summary: 'User right to erasure, deletion timelines, and statutory CERT-In / tax archival rules.',
  },
];

const SECTION_HEADING_STYLE = {
  color: '#FFFFFF',
  fontSize: '1.2rem',
  marginTop: '1.65rem',
  marginBottom: '0.6rem',
};

const LIST_STYLE = { paddingLeft: '1.25rem', marginBottom: '0.9rem' };

export default function ArchiDraftLegal({ currentView, onNavigate }) {
  const resolvedView = resolveLegalViewFromToken(currentView) || 'archi-draft-terms';
  const activeDoc = resolvedView.replace('archi-draft-', '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleSelectDoc = (docId) => {
    if (onNavigate) {
      onNavigate(docId);
    } else {
      window.location.assign(`#${docId}`);
    }
  };

  return (
    <div
      className="ad-legal-page"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg, #0B0D11)',
        color: 'var(--color-text-primary, #F8FAFC)',
        padding: '4rem 1.5rem 8rem',
        fontFamily: 'var(--font-body, system-ui, sans-serif)',
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        {/* Top Return Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '1rem',
          }}
        >
          <button
            type="button"
            onClick={() => {
              if (onNavigate) {
                onNavigate('home');
              } else {
                window.location.assign(STUDIO_WEBSITE);
              }
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#C6A969',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
            aria-label="Return to Draughtsman Studio Homepage"
          >
            <ArrowLeft size={16} />
            <span>RETURN TO STUDIO</span>
          </button>
          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'monospace' }}>
            OFFICIAL GOVERNANCE &amp; POLICY CENTER // CLAIMED &amp; EFFECTIVE
          </span>
        </div>

        {/* Authoritative Effective Status Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.85rem',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.32)',
            borderRadius: '10px',
            padding: '1.1rem 1.35rem',
            marginBottom: '2.25rem',
            fontSize: '0.86rem',
            color: '#E2E8F0',
            lineHeight: 1.55,
          }}
        >
          <CheckCircle2 size={20} style={{ color: '#34D399', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ color: '#34D399' }}>DOCUMENT STATUS: CLAIMED &amp; EFFECTIVE (v1.1.0 — DPDP ACT, 2023 HARMONIZED)</strong>
            {' — '}
            Published by <strong>DRAUGHTSMAN STUDIO</strong> (Sole Proprietorship, Chennai, Tamil Nadu, Republic of India) · Data Fiduciary &amp; Publisher:{' '}
            <strong>DRAUGHTSMAN STUDIO</strong> · Effective Date:{' '}
            <strong>2026-10-24 (Updated 2026-12-07)</strong>. These governance instruments apply uniformly across our main studio website (
            <code>www.draughtsmanstudio.com</code>), official Archi Draft product gateway (<code>archidraft.draughtsmanstudio.com</code>), web workspace (
            <code>archidraft-app.pages.dev</code>), Windows Desktop edition, and Android mobile application.
          </div>
        </div>

        {/* Tabbed Navigation + Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(260px, 310px) minmax(0, 1fr)',
            gap: '2rem',
            alignItems: 'start',
          }}
          className="ad-legal-grid"
        >
          <style>{`
            @media (max-width: 860px) {
              .ad-legal-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>

          {/* Left Column: Document Switcher */}
          <div
            style={{
              background: '#14171D',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <div
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                color: '#94A3B8',
                marginBottom: '0.45rem',
                paddingLeft: '0.5rem',
              }}
            >
              CLAIMED LEGAL POLICIES ({LEGAL_DOCS.length})
            </div>

            {LEGAL_DOCS.map((doc) => {
              const IconComp = doc.icon;
              const isActive = activeDoc === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleSelectDoc(doc.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.8rem 0.95rem',
                    borderRadius: '8px',
                    border: isActive ? '1px solid #C6A969' : '1px solid transparent',
                    background: isActive ? 'rgba(198, 169, 105, 0.14)' : 'transparent',
                    color: isActive ? '#FFFFFF' : '#94A3B8',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <IconComp size={17} style={{ color: isActive ? '#C6A969' : '#64748B', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.86rem', fontWeight: isActive ? 700 : 500 }}>
                    {doc.title}
                  </span>
                </button>
              );
            })}

            <div
              style={{
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                fontSize: '0.78rem',
                color: '#94A3B8',
                paddingLeft: '0.4rem',
                lineHeight: 1.6,
              }}
            >
              <div>
                Support:{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: '#C6A969', textDecoration: 'none' }}>
                  {SUPPORT_EMAIL}
                </a>
              </div>
              <div>
                Grievance Officer:{' '}
                <a href={`mailto:${GRIEVANCE_EMAIL}`} style={{ color: '#C6A969', textDecoration: 'none' }}>
                  {GRIEVANCE_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Active Document Content */}
          <div
            style={{
              background: '#14171D',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '2.25rem',
              minHeight: '520px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                paddingBottom: '1rem',
              }}
            >
              <div>
                <span style={{ fontSize: '0.7rem', color: '#34D399', fontWeight: 700, letterSpacing: '2px' }}>
                  CLAIMED &amp; EFFECTIVE LEGAL INSTRUMENT // DPDP ACT, 2023 COMPLIANT
                </span>
                <h1
                  style={{
                    fontFamily: 'var(--font-heading, "Playfair Display", serif)',
                    fontSize: '1.9rem',
                    margin: '0.25rem 0 0 0',
                    color: '#FFFFFF',
                  }}
                >
                  {LEGAL_DOCS.find((d) => d.id === activeDoc)?.title}
                </h1>
              </div>
              <span style={{ fontSize: '0.76rem', color: '#94A3B8', fontFamily: 'monospace' }}>
                Effective: 2026-10-24 (Active)
              </span>
            </div>

            {/* DOCUMENT 1: TERMS AND CONDITIONS */}
            {activeDoc === 'terms' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <p>
                  These Terms and Conditions constitute a legally binding electronic contract under the{' '}
                  <strong>Indian Contract Act, 1872</strong> and the{' '}
                  <strong>Information Technology Act, 2000</strong> between you (&ldquo;Visitor&rdquo;, &ldquo;Client&rdquo;,
                  or &ldquo;User&rdquo;) and <strong>DRAUGHTSMAN STUDIO</strong> (Sole Proprietorship, Chennai, Tamil
                  Nadu, Republic of India). They govern your access to and use of{' '}
                  <code>https://www.draughtsmanstudio.com</code>, <code>https://archidraft.draughtsmanstudio.com</code>,{' '}
                  <code>https://archidraft-app.pages.dev</code>, and the Archi Draft Windows Desktop and Android
                  applications.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Scope of Studio Website &amp; Archi Draft Platform</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Draughtsman Studio Official Website (<code>www.draughtsmanstudio.com</code>):</strong>{' '}
                    Presents our architectural, interior, facade, and structural design portfolio, enables prospective
                    clients to submit consultation inquiries, and hosts the public cryptographic certificate verification
                    registry (<code>/verify</code>). Submitting a website contact inquiry is a preliminary request for
                    consultation and does not establish a formal Architect-of-Record engagement until a written scope
                    and fee agreement is mutually executed.
                  </li>
                  <li>
                    <strong>Archi Draft Workflow Platform:</strong> A technical architectural workflow coordination and
                    vocational CAD drafting training software system providing encrypted Cloudflare R2 drawing storage,
                    9-stage revision tracking, and practicum management across Web, Windows Desktop, and Android. The
                    software platform itself is <strong>not</strong> a municipal sanctioning authority or substitute for
                    licensed site supervision.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>2. Eligibility, Age Gate &amp; Role Responsibilities</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Minimum Age (DPDP Act Section 9):</strong> Submitting commercial consultation inquiries and
                    registering self-service accounts require you to be at least <strong>18 years of age</strong> and
                    competent to contract under Section 11 of the Indian Contract Act, 1872.
                  </li>
                  <li>
                    <strong>Client / Consulting Engineer:</strong> Submits accurate project briefs, base surveys, and
                    dimensions; conducts consolidated revision reviews; ensures final Good-for-Construction (GFC/AFC)
                    sets are independently verified and stamped by a licensed Architect or Structural Engineer of Record.
                  </li>
                  <li>
                    <strong>Draughtsman:</strong> Produces 2D/3D CAD deliverables (<code>.dwg</code>, <code>.dxf</code>,{' '}
                    <code>.pdf</code>, <code>.ifc</code>) adhering to studio layering conventions and NBC 2016 guidelines
                    under strict client confidentiality.
                  </li>
                  <li>
                    <strong>Student / Apprentice:</strong> Completes vocational CAD modules and practical evaluations
                    under academic integrity rules without plagiarism or credential falsification.
                  </li>
                  <li>
                    <strong>Studio Admin:</strong> Coordinates project dispatch, user verification, and audit logging
                    under least-privilege access controls.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Intellectual Property &amp; Portfolio Protection</h2>
                <p>
                  All architectural visualizations, residential and commercial portfolio photography, 3D renders, CAD
                  details, brand trademarks, and proprietary software architecture on{' '}
                  <code>draughtsmanstudio.com</code> (including web and platform systems designed and developed in
                  partnership with{' '}
                  <a
                    href={PIXELMINT_WEBSITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#C6A969', textDecoration: 'underline' }}
                  >
                    Pixelmint Studio MVS
                  </a>
                  ) are protected under the <strong>Indian Copyright Act, 1957</strong> and applicable intellectual
                  property laws. Unauthorized copying, automated scraping, watermark removal, redistribution, or
                  ingestion into machine-learning training datasets is strictly prohibited. Client CAD deliverables are
                  additionally governed by our <strong>CAD Ownership &amp; IP Framework</strong>.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>4. Acceptable Use &amp; Platform Security</h2>
                <p>
                  You agree not to probe, scan, or test the vulnerability of our Cloudflare Workers, APIs, or storage
                  buckets; inject malicious scripts, malware, or oversized payloads; impersonate another individual or
                  credential holder; or bypass authentication, rate-limiting, or Content Security Policy (CSP)
                  protections. Uploaded drawings are stored on AES-256 encrypted Cloudflare R2 storage, interactive{' '}
                  <strong>PIXMINT BOT</strong> outputs remain informational only, and standard drafting briefs include{' '}
                  <strong>two (2) included contractual revision rounds</strong> (<code>included_revision_rounds = 2</code>)
                  within original project scope.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>5. Commercial Billing, Third-Party Links &amp; Disclaimers</h2>
                <p>
                  Browsing <code>draughtsmanstudio.com</code> and downloading the Archi Draft desktop or mobile clients
                  are free. Annual membership access for Draughtsman and Student portals (<strong>₹1,000 / 365 days</strong>;
                  Engineer/Architect portal free) and contracted project milestones are processed externally through{' '}
                  <strong>Razorpay Software Private Limited</strong> (PCI-DSS Level 1 compliant checkout). External links
                  to third-party websites (such as technology partner attribution at <code>pixelmintmvs.tech</code> or
                  official LinkedIn/Instagram profiles) are provided for convenience and operate under their respective
                  privacy and security terms.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>6. Limitation of Liability, Grievance Redressal &amp; Jurisdiction</h2>
                <p>
                  To the maximum extent permitted by Indian law, Draughtsman Studio shall not be liable for indirect,
                  incidental, or consequential damages arising from unverified site execution or third-party network
                  interruptions. These Terms are governed exclusively by the laws of the{' '}
                  <strong>Republic of India</strong>, and the competent courts at{' '}
                  <strong>Chennai, Tamil Nadu, India</strong> shall have exclusive jurisdiction. Direct support inquiries
                  to <code>{SUPPORT_EMAIL}</code> and statutory grievances to our{' '}
                  <strong>Grievance Redressal Officer</strong> at <code>{GRIEVANCE_EMAIL}</code> (acknowledged within 48
                  hours and resolved within 30 days).
                </p>
              </div>
            )}

            {/* DOCUMENT 2: PRIVACY POLICY & DATA PROTECTION NOTICE */}
            {activeDoc === 'privacy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <p>
                  <strong>DRAUGHTSMAN STUDIO</strong> (Chennai, Tamil Nadu, Republic of India) acts as the{' '}
                  <strong>Data Fiduciary</strong> under the{' '}
                  <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>, read with the{' '}
                  <strong>Information Technology Act, 2000</strong>, <strong>SPDI Rules, 2011</strong>, and{' '}
                  <strong>CERT-In Direction No. 20(3)/2022</strong>. This Notice provides transparent, itemized
                  disclosure under Sections 5 and 6 of the DPDP Act regarding how we collect, process, safeguard, retain,
                  and erase your digital personal data.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Digital Properties &amp; Software Editions Covered</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Draughtsman Studio Website (<code>https://www.draughtsmanstudio.com</code>):</strong>{' '}
                    Architectural portfolio, project consultation Contact Form (<code>/#contact</code>), and public
                    Certificate Verification portal (<code>/verify</code>).
                  </li>
                  <li>
                    <strong>Archi Draft Web Gateways:</strong> <code>https://archidraft.draughtsmanstudio.com</code> and{' '}
                    <code>https://archidraft-app.pages.dev</code> (Engineer, Draughtsman, Student, and Admin consoles).
                  </li>
                  <li>
                    <strong>Windows Desktop Edition (<code>.exe</code>):</strong> Connects over TLS 1.3 to the official
                    workspace, stores only local window geometry (<code>window-state.json</code>) on your PC, and
                    contains zero advertising SDKs or hidden telemetry trackers.
                  </li>
                  <li>
                    <strong>Android Mobile Application (<code>.apk</code>):</strong> Package{' '}
                    <code>com.draughtsmanstudio.archi_draft</code> (v1.3.1+), utilizing encrypted HTTPS API transport and
                    scoped background notification polling solely for authenticated account approval, project milestone,
                    and helpdesk updates.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>2. Itemized Personal Data &amp; Specified Purposes (DPDP Sec. 5)</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Website Consultation Inquiries (<code>draughtsmanstudio.com/#contact</code>):</strong> Your
                    name, email address, phone number, selected project type, and inquiry message — processed{' '}
                    <em>solely</em> upon your explicit affirmative DPDP consent to evaluate your project inquiry and
                    communicate architectural consultation proposals.
                  </li>
                  <li>
                    <strong>Account &amp; Authentication Records:</strong> Full name, email address, chosen portal role (
                    <code>ENGINEER</code>, <code>DRAUGHTSMAN</code>, <code>STUDENT</code>, <code>ADMIN</code>), and
                    Firebase UID. Passwords are cryptographically hashed and isolated by Google Firebase Authentication
                    and are never accessible in plaintext.
                  </li>
                  <li>
                    <strong>Professional, Academic &amp; Credential Data:</strong> Phone number, institution or firm
                    affiliation, specialization, identity/qualification verification proofs, practicum scores, and
                    cryptographic certificate tokens.
                  </li>
                  <li>
                    <strong>Project &amp; CAD Deliverables:</strong> Project briefs, <code>.dwg</code> /{' '}
                    <code>.dxf</code> / <code>.pdf</code> / <code>.ifc</code> drawings, site references, and redline
                    review notes stored in encrypted Cloudflare R2 buckets strictly for assigned project execution.
                  </li>
                  <li>
                    <strong>Security, Device Notification &amp; Payment Metadata:</strong> Scoped mobile notification
                    tokens, SHA-256 hashed IP/timestamp audit trails for consent and erasure events, and Razorpay
                    verification identifiers (<code>order_id</code>, <code>payment_id</code>, cryptographic signature).
                    Card numbers, CVV codes, net-banking credentials, and UPI PINs are never collected or stored by
                    Draughtsman Studio.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Affirmative Consent &amp; Effortless Withdrawal (DPDP Sec. 6)</h2>
                <p>
                  We process personal data only on the basis of your <strong>free, specific, informed, unconditional, and
                  unambiguous consent</strong> signified through clear affirmative action (such as checking the un-prechecked
                  DPDP consent box on our Contact Form, accepting portal onboarding terms, or configuring{' '}
                  <strong>Cookie Preferences</strong>), or for statutory compliance under Section 7 of the DPDP Act. You
                  may withdraw your consent at any time with equal ease by clicking{' '}
                  <strong>Cookie Preferences</strong> in the website footer or emailing{' '}
                  <code>{SUPPORT_EMAIL}</code>. Withdrawal does not affect the legality of processing conducted prior to
                  withdrawal.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>4. Authorized Data Processors &amp; Security Safeguards (DPDP Sec. 8)</h2>
                <p>
                  Under Section 8(4)–8(5) of the DPDP Act, we engage vetted Data Processors under strict confidentiality
                  and technical security controls:
                </p>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Cloudflare, Inc.:</strong> Edge Web Application Firewall (WAF), Workers API, D1 relational
                    database, Pages hosting, and R2 object storage protected with TLS 1.3 in transit, AES-256 encryption
                    at rest, HTTP Strict Transport Security (HSTS), and strict Content Security Policy (CSP) headers.
                  </li>
                  <li>
                    <strong>Google LLC (Firebase Authentication) &amp; Supabase:</strong> Signed JWT identity
                    verification and encrypted studio portfolio/inquiry persistence.
                  </li>
                  <li>
                    <strong>Razorpay Software Private Limited:</strong> PCI-DSS Level 1 certified payment gateway.
                  </li>
                  <li>
                    <strong>FormSubmit (HTTPS Relay):</strong> Encrypted transactional dispatch of website contact form
                    inquiries directly to the Draughtsman Studio desk.
                  </li>
                  <li>
                    <strong>Breach Notification Commitment (Sec. 8(6)):</strong> In the unlikely event of a personal
                    data breach, Draughtsman Studio shall notify the <strong>Data Protection Board of India (DPBI)</strong>,{' '}
                    <strong>CERT-In</strong>, and each affected Data Principal promptly in accordance with statutory
                    rules.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>5. Retention, Cross-Border Compliance &amp; Children&rsquo;s Data</h2>
                <p>
                  We <strong>never</strong> sell, rent, or trade personal data, nor do we run behavioral advertising
                  trackers. Personal data is erased once the specified purpose is satisfied unless retention is mandated
                  by Indian law (Section 8(7)): security and consent logs are retained for <strong>180 days</strong> per
                  CERT-In Direction No. 20(3)/2022; tax and billing invoices are retained for{' '}
                  <strong>8 financial years</strong> under the Income Tax Act, 1961 and CGST Act, 2017; unconverted
                  website contact inquiries are purged within <strong>24 months</strong> or earlier upon request. Any
                  cross-border cloud routing complies strictly with Section 16 of the DPDP Act (excluding any restricted
                  jurisdictions notified by the Central Government). In compliance with <strong>Section 9</strong>, our
                  services are restricted to adults aged <strong>18 years and above</strong>, and we do not knowingly
                  process children&rsquo;s personal data.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>6. Your Data Principal Rights &amp; Grievance Officer (DPDP Sec. 11–14)</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Right to Access Information (Section 11):</strong> Obtain a summary of your personal data
                    being processed and the identities of all Data Processors with whom it has been shared.
                  </li>
                  <li>
                    <strong>Right to Correction &amp; Erasure (Section 12):</strong> Request correction of inaccurate or
                    incomplete data, updating of profile records, or complete erasure of personal data no longer legally
                    required to be retained.
                  </li>
                  <li>
                    <strong>Right to Nominate (Section 14):</strong> Nominate another individual to exercise your rights
                    under the DPDP Act in the event of death or incapacity.
                  </li>
                  <li>
                    <strong>Right of Grievance Redressal (Section 13) &amp; DPBI Escalation:</strong> Contact our
                    designated <strong>Data Protection &amp; Grievance Redressal Officer</strong> at{' '}
                    <a href={`mailto:${GRIEVANCE_EMAIL}`} style={{ color: '#C6A969', textDecoration: 'underline' }}>
                      {GRIEVANCE_EMAIL}
                    </a>{' '}
                    (DRAUGHTSMAN STUDIO, Chennai, Tamil Nadu, India). Every grievance is acknowledged within 48 hours and
                    resolved within <strong>thirty (30) days</strong>. If your grievance remains unresolved or you are
                    unsatisfied with our response, you have the statutory right to lodge a complaint with the{' '}
                    <strong>Data Protection Board of India (DPBI)</strong>. In accordance with Section 15, Data
                    Principals agree to furnish verifiably authentic particulars when exercising statutory rights.
                  </li>
                </ul>
              </div>
            )}

            {/* DOCUMENT 2B: COOKIE & LOCAL STORAGE POLICY (DPDP ACT, 2023) */}
            {activeDoc === 'cookie-policy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <p>
                  This <strong>Cookie &amp; Local Storage Policy</strong> explains how <strong>DRAUGHTSMAN STUDIO</strong>{' '}
                  uses strictly limited HTTP cookies and browser storage (<code>localStorage</code> and{' '}
                  <code>sessionStorage</code>) across <code>https://www.draughtsmanstudio.com</code>,{' '}
                  <code>https://archidraft.draughtsmanstudio.com</code>, and <code>https://archidraft-app.pages.dev</code>{' '}
                  in accordance with the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the{' '}
                  <strong>Information Technology Act, 2000</strong>.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Zero Advertising Pixels or Cross-Site Behavioral Tracking</h2>
                <p>
                  Draughtsman Studio is engineered on a <strong>privacy-by-default</strong> architecture. We do{' '}
                  <strong>not</strong> embed third-party advertising networks, Meta/Facebook pixels, Google Analytics
                  behavioral profiling cookies, cross-site retargeting beacons, or data-broker fingerprinting scripts on
                  any of our websites or applications.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Categories of Cookies &amp; Browser Storage We Use</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Strictly Necessary &amp; Security Storage (Always Active):</strong> Essential for protecting
                    our infrastructure against automated bot attacks and DDoS floods (DPDP Act Section 8(5) reasonable
                    security safeguards), preventing contact-form spam abuse, maintaining authenticated Archi Draft login
                    sessions, and recording your DPDP cookie preference receipt.
                  </li>
                  <li>
                    <strong>Functional UI Preference Storage (Optional — Consent Controlled):</strong> Remembers
                    non-identifying interface conveniences such as your selected Dark/Light architectural theme (
                    <code>theme</code>) and single-tab intro animation state (<code>ds_intro_viewed</code>). When you
                    choose <strong>&ldquo;Essential Only&rdquo;</strong>, optional functional persistence is disabled and
                    cleared.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Complete Itemized Storage Inventory</h2>
                <div style={{ overflowX: 'auto', marginTop: '0.85rem', marginBottom: '1.25rem' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '0.83rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <thead>
                      <tr style={{ background: 'rgba(198, 169, 105, 0.12)', color: '#FFFFFF', textAlign: 'left' }}>
                        <th style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Key / Name</th>
                        <th style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Mechanism</th>
                        <th style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Category</th>
                        <th style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Purpose &amp; Retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <code>ds_dpdp_cookie_consent_v1</code>
                        </td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>localStorage</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#34D399' }}>Strictly Necessary</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          Stores your timestamped DPDP consent choice (<code>essential</code> or <code>all</code>). Retained for 180 days or until modified.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <code>__cf_bm</code>, <code>cf_clearance</code>
                        </td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>HTTP Cookie (Secure, HttpOnly)</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#34D399' }}>Strictly Necessary</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          Cloudflare edge bot-management and DDoS defense verification. Expires within 30 minutes to 24 hours.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <code>ds_contact_cooldown</code>
                        </td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>sessionStorage</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#34D399' }}>Strictly Necessary</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          Enforces a 60-second anti-spam rate limit after submitting a Contact Form inquiry. Cleared when tab closes.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <code>firebase:authUser:*</code>
                        </td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>IndexedDB / localStorage</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#34D399' }}>Strictly Necessary</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          Used only inside the authenticated Archi Draft web workspace to keep signed-in users authenticated; erased immediately on Sign Out.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <code>theme</code>
                        </td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>localStorage</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#C6A969' }}>Functional (Optional)</td>
                        <td style={{ padding: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          Remembers your Dark/Light visual theme preference across visits when functional preferences are enabled.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.7rem' }}>
                          <code>ds_intro_viewed</code>
                        </td>
                        <td style={{ padding: '0.7rem' }}>sessionStorage</td>
                        <td style={{ padding: '0.7rem', color: '#C6A969' }}>Functional (Session)</td>
                        <td style={{ padding: '0.7rem' }}>
                          Prevents replaying the 3-second studio intro animation within the same active browser tab; cleared automatically on tab close.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 style={SECTION_HEADING_STYLE}>4. Managing or Withdrawing Your Consent (DPDP Sec. 6(4))</h2>
                <p>
                  Under Section 6(4) of the DPDP Act, withdrawing or changing your storage consent is just as effortless
                  as granting it. You can update or withdraw optional functional storage at any time using the button
                  below, via the <strong>Cookie Preferences</strong> link in our website footer, or through your
                  browser&rsquo;s site-data settings.
                </p>
                <div style={{ marginTop: '1rem', marginBottom: '1.25rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.dispatchEvent(new CustomEvent('ds:open-cookie-settings'));
                      }
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      background: 'rgba(198, 169, 105, 0.14)',
                      border: '1px solid #C6A969',
                      color: '#C6A969',
                      padding: '0.7rem 1.2rem',
                      borderRadius: '8px',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    <SlidersHorizontal size={15} />
                    <span>Open Cookie &amp; Storage Preferences</span>
                  </button>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                  Questions regarding cookies or browser storage may be directed to our Data Protection &amp; Grievance
                  Redressal Desk at <code>{GRIEVANCE_EMAIL}</code>.
                </p>
              </div>
            )}

            {/* DOCUMENT 3: AI USAGE DISCLAIMER */}
            {activeDoc === 'ai-disclaimer' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. Informational AI Nature</h2>
                <p>
                  <strong>PIXMINT BOT</strong> is an automated conversational guidance assistant built for platform
                  navigation, drafting workflow explanations, and educational standards. PIXMINT BOT is{' '}
                  <strong>not</strong> a licensed architect, registered structural consultant, chartered engineer, or
                  legal advisor.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Mandatory Human-in-the-Loop Verification</h2>
                <p>
                  Every dimension, structural formula, drawing note, or building code reference surfaced by PIXMINT BOT
                  is for preliminary informational purposes only and must be independently evaluated, verified, and
                  stamped by a qualified human professional prior to construction or municipal filing.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>3. Limitation of Liability &amp; Tenant Isolation</h2>
                <p>
                  DRAUGHTSMAN STUDIO assumes no liability for calculation errors, structural
                  defects, municipal rejections, or site accidents resulting from unverified reliance on AI output.
                  PIXMINT BOT operates strictly isolated from private tenant CAD files.
                </p>
              </div>
            )}

            {/* DOCUMENT 4: ARCHITECTURAL & ENGINEERING DISCLAIMER */}
            {activeDoc === 'engineering-disclaimer' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. No Architect or Engineer of Record Appointment</h2>
                <p>
                  Archi Draft is a technical drafting coordination and educational software platform, not a licensed
                  architectural firm or structural engineering consultancy. DRAUGHTSMAN STUDIO does not serve as Architect
                  of Record or Structural Engineer of Record for client projects coordinated through the software.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Professional &amp; Statutory Compliance</h2>
                <p>
                  Commissioning consulting engineers and registered architects remain solely responsible for soil
                  investigation, dead/live structural load calculations, seismic design, compliance with the{' '}
                  <strong>National Building Code of India (NBC 2016)</strong>, and municipal bye-laws.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>3. On-Site Execution Boundaries</h2>
                <p>
                  Archi Draft does not supervise physical construction sites or execute structural testing. All drawings
                  must be checked and stamped by registered professionals prior to site execution.
                </p>
              </div>
            )}

            {/* DOCUMENT 5: CAD DRAWING OWNERSHIP & IP FRAMEWORK */}
            {activeDoc === 'ip-policy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <p>
                  Governed by the <strong>Indian Copyright Act, 1957</strong>. Uploading or exchanging drawings inside
                  Archi Draft causes no automatic copyright assignment without bilateral settlement.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Background Intellectual Property</h2>
                <p>
                  Clients and consulting engineers retain all pre-existing ownership rights, copyrights, and trade
                  secrets in briefs, site surveys, sketches, and reference drawings uploaded to the platform.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Limited Platform Hosting License</h2>
                <p>
                  Users grant Draughtsman Studio a strictly limited, revocable license to store files on encrypted
                  Cloudflare R2 buckets and render previews exclusively for assigned project collaborators.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>3. Completed Deliverable Ownership</h2>
                <p>
                  Ownership and commercial usage rights in final completed CAD deliverables transfer to the
                  commissioning client upon full settlement of agreed milestone fees, subject to written project terms.
                </p>
              </div>
            )}

            {/* DOCUMENT 6: PROJECT REVISION & CORRECTION POLICY */}
            {activeDoc === 'revision-policy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. Included Contractual Revision Rounds</h2>
                <p>
                  Every standard drafting project brief includes <strong>two (2) included revision rounds</strong> (
                  <code>included_revision_rounds = 2</code>) for correcting drafting inaccuracies, minor dimensional
                  adjustments, and annotation updates within the original submitted project brief.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Review Window &amp; Out-of-Scope Changes</h2>
                <p>
                  Clients have <strong>seven (7) calendar days</strong> following deliverable upload to submit
                  consolidated redline correction notes. Major structural redesigns, changes to total built-up area,
                  additional storeys, or conceptual overhauls constitute separate billable scope expansions.
                </p>
              </div>
            )}

            {/* DOCUMENT 7: SUBSCRIPTION, CANCELLATION & REFUND POLICY */}
            {activeDoc === 'refund-policy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. Portal Subscriptions &amp; Annual Access</h2>
                <p>
                  Annual membership access for Student and Draughtsman portals (<strong>₹1,000 / 365 days</strong>,
                  billed via PCI-DSS compliant Razorpay checkout; Engineer/Architect portal free) is activated upon
                  server payment signature verification.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Project Milestone Cancellations</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Pre-Assignment:</strong> 100% refund if cancelled prior to draughtsman allocation.
                  </li>
                  <li>
                    <strong>In-Progress Work:</strong> Pro-rata refund reflecting verified hours and preliminary CAD
                    sheets completed.
                  </li>
                  <li>
                    <strong>Delivered Milestone:</strong> Non-refundable once final CAD deliverables have been accessed
                    or downloaded.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Student Training Course Refunds</h2>
                <p>
                  Eligible for full refund within <strong>seven (7) calendar days</strong> of enrollment provided course
                  completion progress remains under <strong>15%</strong> and no completion certificate has been issued.
                  Contact <code>{SUPPORT_EMAIL}</code> for billing adjustments.
                </p>
              </div>
            )}

            {/* DOCUMENT 8: CERTIFICATE VERIFICATION POLICY */}
            {activeDoc === 'verification-policy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. Authoritative Registry Verification</h2>
                <p>
                  Draughtsman Studio issues verifiable digital credentials for completed CAD practicums and studio
                  accreditations. Every issued certificate carries a unique verification token recorded in our
                  authoritative database and verifiable at{' '}
                  <a
                    href="https://www.draughtsmanstudio.com/verify"
                    style={{ color: '#C6A969', textDecoration: 'underline' }}
                  >
                    draughtsmanstudio.com/verify
                  </a>
                  .
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Privacy-Minimized Public Lookup</h2>
                <p>
                  Public verification displays only the credential title, issuing studio authority, issuance date,
                  status, and authorized recipient details. Private contact records, payment details, and internal CAD
                  drawings are never exposed.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>3. Revocation Authority</h2>
                <p>
                  Draughtsman Studio reserves sole authority to revoke credentials issued in error or invalidated due
                  to verified academic dishonesty.
                </p>
              </div>
            )}

            {/* DOCUMENT 9: ACCOUNT & DATA DELETION */}
            {activeDoc === 'deletion' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <h2 style={SECTION_HEADING_STYLE}>1. Right to Account &amp; Data Erasure</h2>
                <p>
                  Under the DPDP Act, 2023, registered users may request deletion of their account credentials,
                  personal profile records, and non-statutory workflow data.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Submission Protocol &amp; Timeline</h2>
                <ol style={LIST_STYLE}>
                  <li>
                    Email <strong>{SUPPORT_EMAIL}</strong> from your registered email address (or submit an erasure
                    request from in-app Profile Settings) with subject <code>Account Deletion Request</code>.
                  </li>
                  <li>Provide your full name and Firebase UID or registered phone number for ownership check.</li>
                  <li>
                    Requests are acknowledged within 48 hours and processed within{' '}
                    <strong>seven (7) business days</strong>.
                  </li>
                </ol>

                <h2 style={SECTION_HEADING_STYLE}>3. Statutory Retention Exceptions</h2>
                <p>
                  Security consent/activity logs remain archived for 180 days (CERT-In Direction No. 20(3)/2022), and
                  commercial invoices or tax records are retained for 8 financial years under Indian tax law.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
