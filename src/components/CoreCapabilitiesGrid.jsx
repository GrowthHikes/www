import React from 'react';
import { Link } from 'react-router-dom';
import SideLabel from './SideLabel';
import { Camera, Bot, TrendingUp, Code2, MapPin, Sparkles, ArrowRight } from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'drone-shooting',
    number: '01',
    title: '4K FPV Drone Cinematography',
    tag: 'PRODUCTION',
    desc: 'Breathtaking 4K aerial shots and high-speed FPV flythroughs by licensed DGCA pilots for real estate, luxury resorts, hospitality, and viral brand commercials.',
    icon: Camera,
    color: '#1ddca8',
    link: '/services/drone-shooting',
  },
  {
    id: 'ai-agents',
    number: '02',
    title: 'Autonomous AI Agents & Bots',
    tag: 'AUTOMATION',
    desc: 'Automated multi-agent workflows, 24/7 WhatsApp customer intake bots, AI voice receptionists, and direct CRM sync.',
    icon: Bot,
    color: '#8dffe0',
    link: '/solutions',
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Performance Marketing & Viral Reels',
    tag: 'GROWTH',
    desc: 'High-converting Meta & Google ad funnels paired with algorithmically engineered short-form video reels that produce predictable, high-ROAS returns.',
    icon: TrendingUp,
    color: '#38bdf8',
    link: '/services/social-media',
  },
  {
    id: 'software-dev',
    number: '04',
    title: 'Full-Stack Software, SaaS & Apps',
    tag: 'ENGINEERING',
    desc: 'Web platforms, custom CRM/ERP tools, and iOS and Android apps built with React, Flutter, Python, and cloud services.',
    icon: Code2,
    color: '#6366f1',
    link: '/services/software-dev',
  },
  {
    id: 'local-seo',
    number: '05',
    title: 'Hyper-Local SEO & Map Dominance',
    tag: 'VISIBILITY',
    desc: 'Place your physical business or regional service in the top 3 of Google Local Map Packs, outranking competitors and driving high-intent inbound calls.',
    icon: MapPin,
    color: '#facc15',
    link: '/services/local-seo',
  },
  {
    id: 'branding-creative',
    number: '06',
    title: 'Brand Identity & Visual Ecosystems',
    tag: 'CREATIVE',
    desc: 'Brand identity systems, motion design, and UI/UX systems built for clarity and consistent presentation across channels.',
    icon: Sparkles,
    color: '#ec4899',
    link: '/services/branding-creative',
  },
];

export default function CoreCapabilitiesGrid({ onSelectService }) {
  return (
    <section className="tlc-section" style={{
      boxSizing: 'border-box',
      backgroundColor: '#05070a',
      position: 'relative',
      padding: '100px 0',
      overflow: 'hidden',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', gap: '32px' }}>
          {/* SideLabel in Dark Theme */}
          <SideLabel text="CORE EXPERTISE" theme="dark" />

          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Header */}
            <div style={{ marginBottom: '56px' }}>
              <div style={{
                display: 'inline-block',
                color: '#1ddca8',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}>
                [ REVERSE-ENGINEERED FOR SCALE ]
              </div>
              <h2 style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)',
                fontWeight: 800,
                color: '#ffffff',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}>
                Our Flagship <span style={{ color: '#1ddca8' }}>Growth Capabilities</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: '680px', marginTop: '12px' }}>
                Each capability works together: video production brings qualified attention, while automated follow-up and custom software convert inquiries into booked revenue.
              </p>
            </div>

            {/* Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
            }}>
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.id}
                    style={{
                      background: 'rgba(12, 16, 24, 0.75)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '20px',
                      padding: '32px',
                      position: 'relative',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      backdropFilter: 'blur(12px)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.borderColor = 'rgba(29, 220, 168, 0.45)';
                      e.currentTarget.style.boxShadow = '0 12px 36px rgba(29, 220, 168, 0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div>
                      {/* Top Row: Number & Tag */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <span style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.8rem',
                          fontWeight: 800,
                          color: 'rgba(255, 255, 255, 0.25)',
                        }}>
                          {cap.number}
                        </span>
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          color: cap.color,
                          background: `${cap.color}18`,
                          border: `1px solid ${cap.color}40`,
                          padding: '3px 10px',
                          borderRadius: '999px',
                        }}>
                          {cap.tag}
                        </span>
                      </div>

                      {/* Icon */}
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '20px',
                        color: cap.color,
                      }}>
                        <Icon size={24} />
                      </div>

                      {/* Title & Desc */}
                      <h3 style={{
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        marginBottom: '12px',
                        fontFamily: 'var(--font-display)',
                      }}>
                        {cap.title}
                      </h3>
                      <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '24px' }}>
                        {cap.desc}
                      </p>
                    </div>

                    {/* Bottom CTA Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                      <Link
                        to={cap.link}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: '#f8fafc',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = cap.color)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#f8fafc')}
                      >
                        <span>Deep Dive</span>
                        <ArrowRight size={15} />
                      </Link>

                      <button
                        onClick={() => onSelectService && onSelectService({ id: cap.id, title: cap.title })}
                        style={{
                          background: 'rgba(29, 220, 168, 0.12)',
                          border: '1px solid rgba(29, 220, 168, 0.3)',
                          color: '#1ddca8',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          padding: '6px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#1ddca8';
                          e.currentTarget.style.color = '#000';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(29, 220, 168, 0.12)';
                          e.currentTarget.style.color = '#1ddca8';
                        }}
                      >
                        Book Capability
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
