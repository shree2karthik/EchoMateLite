import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const API = 'http://localhost:5000/api';

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API}/posts`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(res.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setPosting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API}/posts`,
        { content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts([res.data, ...posts]);
      setContent('');
    } catch (err) {
      console.error('Post error:', err.response?.data);
      setError('Failed to create post. Please try again.');
    } finally {
      setPosting(false);
    }
  };

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p._id !== id));
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>

        {/* Post composer */}
        <div style={styles.composer}>
          <div style={styles.composerHeader}>
            <div style={styles.avatar}>
              {user?.displayName?.[0]?.toUpperCase() || 'U'}
            </div>
            <span style={styles.greeting}>
              What's on your mind, {user?.displayName || user?.username}?
            </span>
          </div>
          <form onSubmit={handlePost}>
            <textarea
              style={styles.textarea}
              placeholder="Share something with the community..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={500}
              rows={3}
            />
            <div style={styles.composerFooter}>
              <span style={styles.charCount}>{content.length}/500</span>
              <button
                type="submit"
                style={styles.postButton}
                disabled={posting || !content.trim()}
              >
                {posting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
          {error && <p style={styles.error}>{error}</p>}
        </div>

        {/* Feed */}
        <div style={styles.feed}>
          {loading ? (
            <div style={styles.center}>Loading posts...</div>
          ) : posts.length === 0 ? (
            <div style={styles.center}>
              <p>No posts yet. Be the first to post!</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#f0f2f5' },
  container: { maxWidth: '600px', margin: '0 auto', padding: '24px 16px' },
  composer: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
  composerHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' },
  avatar: { width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#4361ee', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', flexShrink: 0 },
  greeting: { color: '#666', fontSize: '15px' },
  textarea: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' },
  composerFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' },
  charCount: { color: '#aaa', fontSize: '13px' },
  postButton: { padding: '8px 24px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#c33', fontSize: '13px', marginTop: '8px' },
  feed: { marginTop: '8px' },
  center: { textAlign: 'center', color: '#888', padding: '40px' }
};

export default Feed;