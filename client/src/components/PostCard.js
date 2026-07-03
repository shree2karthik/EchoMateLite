import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const isAuthor = user?.id === post.author?._id || 
                 user?.id === post.author?.id ||
                 user?._id === post.author?._id;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (onDelete) onDelete(post._id);
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          {post.author?.displayName?.[0]?.toUpperCase() || 'U'}
        </div>
        <div style={styles.authorInfo}>
          <Link to={`/profile/${post.author?.username}`} style={styles.authorName}>
            {post.author?.displayName || post.author?.username}
          </Link>
          <p style={styles.username}>@{post.author?.username}</p>
        </div>
        {isAuthor && (
          <button onClick={handleDelete} style={styles.deleteButton}>
            🗑️
          </button>
        )}
      </div>
      <p style={styles.content}>{post.content}</p>
      <p style={styles.timestamp}>{formatDate(post.createdAt)}</p>
    </div>
  );
};

const styles = {
  card: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', marginBottom: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', transition: 'box-shadow 0.2s', border: '1px solid #f0f0f0' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' },
  avatar: { width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#4361ee', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', flexShrink: 0 },
  authorInfo: { flex: 1 },
  authorName: { fontWeight: 'bold', color: '#1a1a2e', textDecoration: 'none', fontSize: '15px' },
  username: { color: '#888', fontSize: '13px', margin: '2px 0 0 0' },
  content: { color: '#333', fontSize: '15px', lineHeight: '1.6', margin: '0 0 12px 0', wordBreak: 'break-word' },
  timestamp: { color: '#bbb', fontSize: '12px', margin: 0 },
  deleteButton: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '4px', borderRadius: '4px', color: '#ccc' }
};

export default PostCard;