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
} from 'lucide-react';
import {
  SUPPORT_EMAIL,
  GRIEVANCE_EMAIL,
  STUDIO_WEBSITE,
  resolveLegalViewFromToken,
} from './archidraft.config';

const LEGAL_DOCS = [
  {
    id: 'terms',
    title: 'Platform Terms and Conditions',
    icon: FileText,
    summary: 'Governing contractual terms between users and Draughtsman Studio (Proprietor: Mohammed Mosin S).',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy & Data Protection Notice',
    icon: Shield,
    summary: 'DPDP Act 2023, CERT-In 180-day logs, Firebase/Cloudflare/Razorpay subprocessors, and Desktop/Web/Android editions.',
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
            <strong style={{ color: '#34D399' }}>DOCUMENT STATUS: CLAIMED &amp; EFFECTIVE (v1.0.0)</strong>
            {' — '}
            Published by <strong>DRAUGHTSMAN STUDIO</strong> (Sole Proprietorship of{' '}
            <strong>MOHAMMED MOSIN S</strong>, Republic of India) · Microsoft Store Publisher:{' '}
            <strong>PIXELMINT STUDIO MVS</strong> (Store ID: <code>9N4SB28DL6BD</code>) · Effective Date:{' '}
            <strong>2026-10-24 (Active &amp; Claimed)</strong>. These policies apply uniformly across our web portal (
            <code>archidraft-app.pages.dev</code>), official site (<code>archidraft.draughtsmanstudio.com</code>),
            Windows Desktop editions, and Android mobile application.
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
                  CLAIMED &amp; EFFECTIVE LEGAL INSTRUMENT // v1.0.0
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
                  These Platform Terms and Conditions constitute a legally binding contract under the{' '}
                  <strong>Indian Contract Act, 1872</strong> between you and <strong>DRAUGHTSMAN STUDIO</strong>, a sole
                  proprietorship operated by <strong>MOHAMMED MOSIN S</strong> (Republic of India), published on
                  Microsoft Store under publisher display name <strong>PIXELMINT STUDIO MVS</strong>.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Platform Scope &amp; Service Boundaries</h2>
                <p>
                  Archi Draft is a technical architectural workflow coordination and vocational CAD drafting training
                  portal accessible across web (<code>archidraft-app.pages.dev</code>), official web gateway (
                  <code>archidraft.draughtsmanstudio.com</code>), Windows Desktop, and Android. Archi Draft provides encrypted
                  Cloudflare R2 drawing storage, revision tracking, and curriculum management, and is{' '}
                  <strong>not</strong> a licensed architectural consultancy or municipal permit authority.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>2. Eligibility &amp; Role Responsibilities</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Age Requirement:</strong> Commercial portal accounts (Client/Engineer and Draughtsman) and
                    self-service registration require users to be at least <strong>18 years of age</strong>.
                  </li>
                  <li>
                    <strong>Client / Consulting Engineer:</strong> Submits project briefs, base surveys, and dimensions;
                    initiates structured revision rounds; ensures final construction sets are verified and stamped by a
                    registered architect or engineer of record.
                  </li>
                  <li>
                    <strong>Draughtsman:</strong> Produces 2D/3D CAD deliverables (<code>.dwg</code>, <code>.dxf</code>,{' '}
                    <code>.pdf</code>) adhering to
                    requested conventions and NBC 2016 standards while preserving strict client confidentiality.
                  </li>
                  <li>
                    <strong>Student / Trainee:</strong> Completes authorized vocational modules and practical
                    evaluations under academic integrity standards.
                  </li>
                  <li>
                    <strong>Studio Admin:</strong> Coordinates project assignments, verification records, and security
                    auditing under least-privilege controls.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Document Security, AI Isolation &amp; Revisions</h2>
                <p>
                  Uploaded drawings are stored on encrypted Cloudflare R2 storage and may be scanned for malicious
                  payloads. Interactive <strong>PIXMINT BOT</strong> responses are informational only and must be
                  independently checked by qualified professionals. Standard project briefs include{' '}
                  <strong>two (2) included contractual revision rounds</strong> (<code>included_revision_rounds = 2</code>) within
                  original scope.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>4. Commercial Terms &amp; External Payment Processing</h2>
                <p>
                  Downloading the desktop or web portals is free. Accessing Draughtsman and Student annual membership
                  portals (configured at <strong>₹1,000 / 365 days</strong>; Engineer/Architect access free) and project
                  milestones uses <strong>Razorpay Software Private Limited</strong> (PCI-DSS Level 1 compliant external
                  web checkout). Refunds and cancellations follow our Claimed Subscription, Cancellation &amp; Refund
                  Policy.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>5. Grievance Redressal &amp; Governing Law</h2>
                <p>
                  Governed exclusively by the laws of the <strong>Republic of India</strong>. Direct support requests to{' '}
                  <code>{SUPPORT_EMAIL}</code> and formal statutory grievances to Grievance Officer{' '}
                  <strong>MOHAMMED MOSIN S</strong> at <code>{GRIEVANCE_EMAIL}</code> (resolved within 30 days).
                </p>
              </div>
            )}

            {/* DOCUMENT 2: PRIVACY POLICY & DATA PROTECTION NOTICE */}
            {activeDoc === 'privacy' && (
              <div style={{ lineHeight: 1.72, fontSize: '0.93rem', color: '#CBD5E1' }}>
                <p>
                  <strong>DRAUGHTSMAN STUDIO</strong> (sole proprietorship of <strong>MOHAMMED MOSIN S</strong>) acts
                  as Data Fiduciary under the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>,
                  the <strong>Information Technology Act, 2000</strong>, <strong>SPDI Rules, 2011</strong>, and{' '}
                  <strong>CERT-In Direction No. 20(3)/2022</strong>.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>1. Editions &amp; Applications Covered</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Official Portal &amp; Web App:</strong> <code>https://archidraft.draughtsmanstudio.com</code>{' '}
                    and <code>https://archidraft-app.pages.dev</code> (Engineer, Draughtsman, Student, and Admin
                    portals).
                  </li>
                  <li>
                    <strong>Windows Desktop Edition (Microsoft Store &amp; Direct Installers):</strong> Published for
                    Microsoft Store under <code>PIXELMINT STUDIO MVS</code> (Store ID: <code>9N4SB28DL6BD</code>,
                    Package Identity: <code>PIXELMINTSTUDIOMVS.ARCHIDRAFT</code>). The desktop app connects over TLS
                    1.3 to the official workspace, stores only local window position/size state (
                    <code>window-state.json</code>) on your PC, and contains zero advertising SDKs or third-party
                    trackers.
                  </li>
                  <li>
                    <strong>Android Application:</strong> Package <code>com.draughtsmanstudio.archi_draft</code>.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>2. Categories of Personal Data Collected</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Account &amp; Identity Data:</strong> Full name, email address, role (
                    <code>ENGINEER</code>, <code>DRAUGHTSMAN</code>, <code>STUDENT</code>, <code>ADMIN</code>), and
                    Firebase UID. Passwords are hashed and isolated by Google
                    Firebase Authentication and never stored in plaintext.
                  </li>
                  <li>
                    <strong>Professional &amp; Academic Profile:</strong> Phone number, qualifications, firm or
                    institution affiliation, specialization, lesson progress, evaluations, and issued certificates.
                  </li>
                  <li>
                    <strong>Project &amp; CAD Workflow Data:</strong> Briefs, <code>.dwg</code> / <code>.dxf</code> /{' '}
                    <code>.pdf</code> / <code>.rvt</code> / <code>.ifc</code> files,
                    site photos, audio correction notes, and revision comments hosted on encrypted Cloudflare R2.
                  </li>
                  <li>
                    <strong>Security &amp; Payment Metadata:</strong> Session timestamps, SHA-256 hashed IPs during
                    consent/erasure actions, and Razorpay payment verification IDs (<code>order_id</code>,{' '}
                    <code>payment_id</code>). Card
                    numbers, CVV, and UPI PINs are never stored by Archi Draft.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>3. Authorized Cloud Infrastructure &amp; Processors</h2>
                <ul style={LIST_STYLE}>
                  <li>
                    <strong>Cloudflare, Inc.:</strong> Workers API, D1 relational database, Pages, and R2 object
                    storage encrypted via TLS 1.3 in transit and AES-256 at rest.
                  </li>
                  <li>
                    <strong>Google LLC (Firebase Authentication):</strong> Identity verification and signed auth tokens.
                  </li>
                  <li>
                    <strong>Razorpay Software Private Limited:</strong> PCI-DSS Level 1 compliant external payment
                    checkout processing.
                  </li>
                  <li>
                    <strong>Pixmint Bot AI Assistant:</strong> Grounded drafting/curriculum assistance; isolated from
                    cross-tenant project files.
                  </li>
                </ul>

                <h2 style={SECTION_HEADING_STYLE}>4. Statutory Retention &amp; Minor Protections</h2>
                <p>
                  We do <strong>not</strong> sell personal data or run behavioral ad profiling. System and consent audit
                  logs are retained for at least <strong>180 days</strong> in India per CERT-In rules; tax and invoice
                  records are retained for <strong>8 financial years</strong> (Income Tax Act, 1961 &amp; CGST Act,
                  2017). Self-service registration is restricted to individuals aged <strong>18 and older</strong> in
                  accordance with Section 9 of the DPDP Act, 2023.
                </p>

                <h2 style={SECTION_HEADING_STYLE}>5. Your DPDP Act Rights &amp; Grievance Contact</h2>
                <p>
                  You have the right to access personal data summaries, update profile fields, request erasure,
                  nominate a representative, and seek grievance redressal. Contact Privacy Support at{' '}
                  <code>{SUPPORT_EMAIL}</code> or Grievance Officer <strong>MOHAMMED MOSIN S</strong> at{' '}
                  <code>{GRIEVANCE_EMAIL}</code>. Verified requests are resolved within thirty (30) days.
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
                  DRAUGHTSMAN STUDIO and MOHAMMED MOSIN S assume no liability for calculation errors, structural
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
                  architectural firm or structural engineering consultancy. Neither DRAUGHTSMAN STUDIO nor MOHAMMED
                  MOSIN S serves as Architect of Record or Structural Engineer of Record for client projects coordinated
                  through the software.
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
