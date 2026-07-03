import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav style={styles.nav}>
        <Link to="/feed" style={styles.brand}>
          🌐 EchoMateLite
        </Link>
        <div style={styles.links}>
          {user && (
            <>
              <Link to={`/profile/${user.username}`} style={styles.profileLink}>
                <div style={styles.avatarSmall}>
                  {user.displayName?.[0]?.toUpperCase() || 'U'}
                </div>
                <span style={styles.userName}>
                  {user.displayName || user.username}
                </span>
              </Link>
              <button
                onClick={() => setShowConfirm(true)}
                style={styles.logoutButton}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Logout confirmation modal */}
      {showConfirm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Logging out?</h3>
            <p style={styles.modalText}>Are you sure you want to log out?</p>
            <div style={styles.modalButtons}>
              <button onClick={handleLogout} style={styles.confirmButton}>
                Yes, Logout
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                style={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 32px', backgroundColor: '#1a1a2e', color: 'white', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(0,0,0,0.3)' },
  brand: { fontSize: '20px', fontWeight: 'bold', color: '#4361ee', textDecoration: 'none', letterSpacing: '0.5px' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  profileLink: { display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' },
  avatarSmall: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#4361ee', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' },
  userName: { color: 'white', fontSize: '14px' },
  logoutButton: { padding: '7px 16px', backgroundColor: 'transparent', color: '#aaa', border: '1px solid #444', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' },
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 },
  modal: { backgroundColor: 'white', borderRadius: '12px', padding: '32px', width: '300px', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' },
  modalTitle: { fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#1a1a2e' },
  modalText: { color: '#666', marginBottom: '24px', fontSize: '14px' },
  modalButtons: { display: 'flex', gap: '12px', justifyContent: 'center' },
  confirmButton: { padding: '10px 24px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  cancelButton: { padding: '10px 24px', backgroundColor: '#eee', color: '#333', border: 'none', borderRadius: '8px', cursor: 'pointer' }
};

export default Navbar;