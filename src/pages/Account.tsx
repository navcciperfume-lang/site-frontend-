import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Footer } from '../components/layout/Footer';
import { InnerPageNavigation } from '../components/layout/InnerPageNavigation';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { getStoredUser, logoutUser, isLoggedIn, updateAccount, deleteAccount } from '../services/auth';
import { getOrders } from '../services/orders';
import type { WcOrder } from '../types/woocommerce';

type Tab = 'profile' | 'orders' | 'addresses' | 'policies' | 'security';

const TABS: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'orders', label: 'Orders' },
  { id: 'addresses', label: 'Addresses' },
  { id: 'policies', label: 'Policies' },
  { id: 'security', label: 'Security' },
];

export function Account() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [orders, setOrders] = useState<WcOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [address, setAddress] = useState({ name: '', address: '', city: '', state: '', postcode: '', country: 'India' });
  const [addressMessage, setAddressMessage] = useState('');
  const [deleteMessage, setDeleteMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    const user = getStoredUser();
    if (user) {
      setProfile({
        name: user.name || '',
        email: user.email || '',
        phone: '',
      });
      try {
        const saved = localStorage.getItem('navcci-address');
        if (saved) setAddress(JSON.parse(saved));
      } catch {
        // Ignore malformed local address data.
      }
    }
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'orders' && isLoggedIn()) {
      setOrdersLoading(true);
      setOrdersError(false);
      getOrders({ perPage: 20 })
        .then((res) => setOrders(res.orders))
        .catch(() => { setOrders([]); setOrdersError(true); })
        .finally(() => setOrdersLoading(false));
    }
  }, [activeTab]);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const handleProfileSave = async () => {
    setProfileSaving(true);
    setProfileMessage('');
    try {
      const updated = await updateAccount(profile);
      setProfile((current) => ({ ...current, name: updated.name || current.name, email: updated.email || current.email }));
      setProfileMessage('Profile updated.');
    } catch (error) {
      setProfileMessage(error instanceof Error ? error.message : 'Unable to update your profile.');
    } finally {
      setProfileSaving(false);
    }
  };

  const handleAddressSave = () => {
    if (!address.name.trim() || !address.address.trim() || !address.city.trim() || !address.postcode.trim()) {
      setAddressMessage('Add your name, address, city, and postcode.');
      return;
    }
    localStorage.setItem('navcci-address', JSON.stringify(address));
    setAddressMessage('Address saved on this device.');
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Delete your NAVCCI account permanently? This cannot be undone.')) return;
    setDeleteMessage('');
    try {
      await deleteAccount();
      localStorage.removeItem('navcci-address');
      navigate('/');
    } catch (error) {
      setDeleteMessage(error instanceof Error ? error.message : 'Unable to delete your account. Please contact support.');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    fontFamily: '"Manrope", sans-serif',
    fontSize: 14,
    color: 'var(--page-text-primary)',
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
        backgroundColor: 'var(--page-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'background-color var(--theme-transition)',
      }}
    >
      <InnerPageNavigation title="ACCOUNT" backTo="/" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          width: '100%',
          maxWidth: 720,
          padding: '0 16px 80px',
          boxSizing: 'border-box',
        }}
      >
        {/* Heading */}
        <h1
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 32,
            fontWeight: 400,
            color: 'var(--page-text-primary)',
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
                color: activeTab === tab.id ? '#1a1a1a' : '#817767',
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
                  onClick={handleProfileSave}
                  disabled={profileSaving}
                  style={{
                    padding: '14px 32px',
                    backgroundColor: '#1a1a1a',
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
                    e.currentTarget.style.backgroundColor = '#1a1a1a';
                  }}
                >
                  {profileSaving ? 'Saving...' : 'Save Changes'}
                </button>
                {profileMessage && <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: profileMessage === 'Profile updated.' ? '#2e7d32' : '#c0392b', margin: '12px 0 0' }}>{profileMessage}</p>}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {ordersLoading ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: '#817767' }}>
                  Loading orders...
                </div>
              ) : ordersError ? (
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
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    style={{ marginBottom: 20, opacity: 0.4 }}
                  >
                    <circle cx="24" cy="24" r="20" stroke="#817767" strokeWidth="1.5" />
                    <path d="M24 16v10M24 30v2" stroke="#817767" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p
                    style={{
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 15,
                      color: '#655e53',
                      margin: '0 0 4px',
                    }}
                  >
                    Unable to load orders
                  </p>
                  <p
                    style={{
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 13,
                      color: '#817767',
                      margin: '0 0 20px',
                    }}
                  >
                    Please check your connection and try again.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrdersLoading(true);
                      setOrdersError(false);
                      getOrders({ perPage: 20 })
                        .then((res) => setOrders(res.orders))
                        .catch(() => { setOrders([]); setOrdersError(true); })
                        .finally(() => setOrdersLoading(false));
                    }}
                    style={{
                      padding: '12px 28px',
                      backgroundColor: '#1a1a1a',
                      color: '#f4f1ea',
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      border: 'none',
                      borderRadius: 64,
                      cursor: 'pointer',
                    }}
                  >
                    Try Again
                  </button>
                </div>
              ) : orders.length === 0 ? (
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
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      backgroundColor: '#fafafa',
                      borderRadius: 12,
                      padding: 20,
                      border: '1px solid rgba(23,23,19,0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 14, fontWeight: 500, color: '#1a1a1a' }}>
                        Order #{order.number}
                      </span>
                      <span style={{
                        fontFamily: '"Instrument Sans", sans-serif',
                        fontSize: 12,
                        padding: '4px 10px',
                        borderRadius: 20,
                        backgroundColor: order.status === 'completed' ? '#e8f5e9' : order.status === 'processing' ? '#fff3e0' : '#f5f5f5',
                        color: order.status === 'completed' ? '#2e7d32' : order.status === 'processing' ? '#e65100' : '#666',
                        textTransform: 'capitalize',
                      }}>
                        {order.status}
                      </span>
                    </div>
                    <div style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#655e53', marginBottom: 8 }}>
                      {new Date(order.date_created).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <div style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#655e53' }}>
                      {order.line_items?.length} item{order.line_items?.length !== 1 ? 's' : ''}
                    </div>
                    <div style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, fontWeight: 500, color: 'var(--page-text-primary)', marginTop: 8 }}>
                      ${order.total}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {(['name', 'address', 'city', 'state', 'postcode', 'country'] as const).map((field) => (
                <div key={field}>
                  <label style={labelStyle}>{field === 'postcode' ? 'Postcode' : field[0].toUpperCase() + field.slice(1)}</label>
                  <input
                    type="text"
                    value={address[field]}
                    onChange={(event) => setAddress((current) => ({ ...current, [field]: event.target.value }))}
                    style={inputStyle}
                  />
                </div>
              ))}
              <button type="button" onClick={handleAddressSave} style={{ ...inputStyle, width: 'fit-content', padding: '0 28px', color: '#f4f1ea', backgroundColor: '#1a1a1a', border: 'none', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Save Address
              </button>
              {addressMessage && <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: addressMessage === 'Address saved on this device.' ? '#2e7d32' : '#c0392b', margin: 0 }}>{addressMessage}</p>}
            </div>
          )}

          {activeTab === 'policies' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['Privacy Policy', '/privacy'], ['Refund & Shipping Policy', '/refund'], ['Frequently Asked Questions', '/faq'], ['Contact Support', '/contact']].map(([label, href]) => (
                <Link key={href} to={href} style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 0', color: 'var(--page-text-primary)', borderBottom: '1px solid rgba(23,23,19,0.08)', fontFamily: '"Instrument Sans", sans-serif', fontSize: 14, textDecoration: 'none' }}>
                  {label}<span aria-hidden="true">&#8594;</span>
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 14, lineHeight: 1.6, color: '#655e53', margin: 0 }}>Your account access is protected by your NAVCCI sign-in session. Sign out on shared devices.</p>
              <button type="button" onClick={handleDeleteAccount} style={{ alignSelf: 'flex-start', padding: '13px 20px', color: '#b33a2e', background: 'transparent', border: '1px solid rgba(179,58,46,0.4)', borderRadius: 10, fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, cursor: 'pointer', textTransform: 'uppercase' }}>
                Delete account
              </button>
              {deleteMessage && <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, color: '#c0392b', margin: 0 }}>{deleteMessage}</p>}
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
          <button
            type="button"
            onClick={handleLogout}
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: '#817767',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#c0392b';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#817767';
            }}
          >
            Logout
          </button>
        </div>
      </motion.div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
