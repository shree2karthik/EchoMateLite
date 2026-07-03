import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';

const Profile = () => {
  const { username } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ displayName: '', bio: '' });
  const [saving, setSaving] = useState(false);

  const API = 'http://localhost:5000/api';
  const isOwner = user?.username === username;

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API}/profile/${username}`);
      setProfile(res.data);
      setForm({ displayName: res.data.displayName, bio: res.data.bio });
      const postsRes = await axios.get(`${API}/posts/user/${res.data._id}`);
      setPosts(postsRes.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await axios.put(`${API}/profile/update`, form);
      setProfile(res.data);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>Loading profile...</div>
    </div>
  );

  if (!profile) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <Navbar />
      <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>User not found.</div>
    </div>
  );

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>

        {/* Profile card */}
        <div style={styles.profileCard}>
          <div style={styles.avatar}>
            {profile.displayName?.[0]?.toUpperCase() || 'U'}
          </div>

          {editing ? (
            <div style={styles.editForm}>
              <input
                style={styles.input}
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="Display Name"
              />
              <textarea
                style={styles.textarea}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Write a short bio..."
                maxLength={200}
                rows={3}
              />
              <div style={styles.editButtons}>
                <button onClick={handleSave} style={styles.saveButton} disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button onClick={() => setEditing(false)} style={styles.cancelButton}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 style={styles.displayName}>{profile.displayName || profile.username}</h2>
              <p style={styles.username}>@{profile.username}</p>
              <p style={styles.bio}>{profile.bio || 'No bio yet.'}</p>
              <p style={styles.postCount}>{posts.length} posts</p>
              {isOwner && (
                <button onClick={() => setEditing(true)} style={styles.editButton}>
                  Edit Profile
                </button>
              )}
            </>
          )}
        </div>

        {/* User posts */}
        <h3 style={styles.postsTitle}>Posts</h3>
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
            No posts yet.
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))
        )}

      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f0f2f5' },
  container: { maxWidth: '600px', margin: '0 auto', padding: '24px 16px' },
  profileCard: { backgroundColor: 'white', borderRadius: '12px', padding: '32px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', textAlign: 'center' },
  avatar: { width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#4361ee', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', margin: '0 auto 16px' },
  displayName: { fontSize: '22px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 4px' },
  username: { color: '#888', margin: '0 0 12px' },
  bio: { color: '#555', fontSize: '15px', margin: '0 0 8px', lineHeight: '1.5' },
  postCount: { color: '#888', fontSize: '13px', margin: '0 0 16px' },
  editButton: { padding: '8px 24px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
  editForm: { textAlign: 'left' },
  input: { width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box', fontFamily: 'inherit', resize: 'vertical' },
  editButtons: { display: 'flex', gap: '8px', marginTop: '12px' },
  saveButton: { padding: '8px 20px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  cancelButton: { padding: '8px 20px', backgroundColor: '#eee', color: '#333', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  postsTitle: { color: '#1a1a2e', marginBottom: '16px' }
};

export default Profile;