import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

type Tab = 'profile' | 'orders' | 'addresses';

const TABS: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'orders', label: 'Orders' },
  { id: 'addresses', label: 'Addresses' },
];

export function Account() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState({
    name: 'Alexandra Fontaine',
    email: 'alexandra@navcci.com',
    phone: '+1 (555) 234-8901',
  });

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    fontFamily: '"Manrope", sans-serif',
    fontSize: 14,
    color: '#171713',
    backgroundColor: '#fafafa',
    border: '1px solid rgba(23,23,19,0.12)',
    borderRadius: 12,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: '"Instrument Sans", sans-serif',
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.04em',
    color: '#655e53',
    marginBottom: 6,
    display: 'block',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#fafafa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 720,
          padding: '120px 16px 80px',
          boxSizing: 'border-box',
        }}
      >
        {/* Heading */}
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 32,
            fontWeight: 400,
            color: '#171713',
            margin: 0,
            marginBottom: 40,
          }}
        >
          My Account
        </h1>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 32,
            borderBottom: '1px solid rgba(23,23,19,0.08)',
            marginBottom: 40,
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 14,
                fontWeight: activeTab === tab.id ? 500 : 400,
                color: activeTab === tab.id ? '#171713' : '#817767',
                backgroundColor: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid #987000' : '2px solid transparent',
                padding: '12px 0',
                cursor: 'pointer',
                transition: 'color 0.2s ease, border-color 0.2s ease',
                marginBottom: -1,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#987000';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(23,23,19,0.12)';
                  }}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#987000';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(23,23,19,0.12)';
                  }}
                />
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#987000';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(23,23,19,0.12)';
                  }}
                />
              </div>
              <div style={{ paddingTop: 8 }}>
                <button
                  type="button"
                  style={{
                    padding: '14px 32px',
                    backgroundColor: '#171713',
                    color: '#f4f1ea',
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    border: 'none',
                    borderRadius: 64,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#2a2a24';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#171713';
                  }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '64px 0',
                textAlign: 'center',
              }}
            >
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                style={{ marginBottom: 20, opacity: 0.4 }}
              >
                <rect x="8" y="12" width="40" height="36" rx="4" stroke="#817767" strokeWidth="1.5" fill="none" />
                <path d="M18 8v8M38 8v8" stroke="#817767" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M8 22h40" stroke="#817767" strokeWidth="1.5" />
              </svg>
              <p
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 15,
                  color: '#655e53',
                  margin: 0,
                }}
              >
                You haven't placed any orders yet
              </p>
              <Link
                to="/shop"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 24,
                  padding: '14px 32px',
                  backgroundColor: '#987000',
                  color: '#f4f1ea',
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  border: 'none',
                  borderRadius: 64,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
              >
                Start Shopping
              </Link>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '64px 0',
                textAlign: 'center',
              }}
            >
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                style={{ marginBottom: 20, opacity: 0.4 }}
              >
                <path
                  d="M28 4C17.5 4 9 12.5 9 23C9 37.5 28 52 28 52C28 52 47 37.5 47 23C47 12.5 38.5 4 28 4Z"
                  stroke="#817767"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="28" cy="23" r="7" stroke="#817767" strokeWidth="1.5" fill="none" />
              </svg>
              <p
                style={{
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 15,
                  color: '#655e53',
                  margin: 0,
                }}
              >
                No saved addresses
              </p>
              <button
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 24,
                  padding: '14px 32px',
                  backgroundColor: 'transparent',
                  color: '#171713',
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(23,23,19,0.2)',
                  borderRadius: 64,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#171713';
                  e.currentTarget.style.color = '#f4f1ea';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#171713';
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M7 2v10M2 7h10" />
                </svg>
                Add Address
              </button>
            </div>
          )}
        </motion.div>

        {/* Logout */}
        <div
          style={{
            borderTop: '1px solid rgba(23,23,19,0.08)',
            paddingTop: 32,
            marginTop: 48,
          }}
        >
          <Link
            to="/login"
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: '#817767',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#c0392b';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#817767';
            }}
          >
            Logout
          </Link>
        </div>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
