'use client';

import { useState, useEffect } from 'react';
import { getCurrentUser } from '@/services/auth';
import { createPost, getAllPosts, deletePost } from '@/services/database';

export default function PostsPage() {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState("");
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        checkUserAndLoadPosts();
    }, []);

    const checkUserAndLoadPosts = async () => {
        setLoading(true);

        const userResult = await getCurrentUser();
        if (userResult.success) {
            setUser(userResult.user);
            await loadPosts();
        } else {
            setError('Please login first');
        }

        setLoading(false);
    };

    const loadPosts = async () => {
        const result = await getAllPosts();
        if (result.success) {
            setPosts(result.posts);
        } else {
            setError(result.error);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!newPost.trim() || !user) return;

        setPosting(true);
        setError('');

        const result = await createPost(
            user.id,
            user.email,
            user.name,
            newPost
        );

        if (result.success) {
            setNewPost('');
            await loadPosts();
        } else {
            setError(result.error);
        }

        setPosting(false);
    };

    const handleDeletePost = async (postId) => {
        if (!confirm('Delete this post?')) return;

        const result = await deletePost(postId);
        if (result.success) {
            await loadPosts();
        } else {
            setError(result.error);
        }
    };

    // 🔹 Loading state
    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h3>Loading...</h3>
            </div>
        );
    }

    // 🔹 Not logged in
    if (!user) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h2>Please login first</h2>
                <div>
                    <a href="/login" style={{ margin: '10px' }}>Login</a>
                    <a href="/register" style={{ margin: '10px' }}>Register</a>
                </div>
            </div>
        );
    }

    // 🔹 Main UI
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>

            {/* Header */}
            <div style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
                <h1>Posts</h1>
                <p>
                    Logged in as: <strong>{user.name}</strong> ({user.email})
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div style={{
                    color: 'red',
                    marginBottom: '20px',
                    padding: '10px',
                    backgroundColor: '#ffe6e6'
                }}>
                    {error}
                </div>
            )}

            {/* Create Post */}
            <div style={{ marginBottom: '40px', padding: '20px', border: '1px solid #ddd' }}>
                <h3>Create New Post</h3>
                <form onSubmit={handleCreatePost}>
                    <textarea
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="What's on your mind?"
                        rows={4}
                        maxLength={500}
                        style={{
                            width: '100%',
                            padding: '10px',
                            marginBottom: '10px'
                        }}
                    />

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{newPost.length}/500</span>

                        <button
                            type="submit"
                            disabled={posting || !newPost.trim()}
                            style={{
                                padding: '10px 20px',
                                backgroundColor: posting || !newPost.trim() ? '#ccc' : '#0070f3',
                                color: 'white',
                                border: 'none',
                                cursor: posting || !newPost.trim() ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {posting ? 'Posting...' : 'Post'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Posts List */}
            <div>
                <h3>All Posts ({posts.length})</h3>

                {posts.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        No posts yet. Be first to post!
                    </p>
                ) : (
                    <div>
                        {posts.map(post => (
                            <div
                                key={post.$id}
                                style={{
                                    marginBottom: '20px',
                                    padding: '15px',
                                    border: '1px solid #ddd',
                                   
                                }}
                            >
                                {/* Header */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '10px'
                                }}>
                                    <div>
                                        <strong>{post.userName}</strong>
                                        <span style={{
                                            color: '#666',
                                            fontSize: '12px',
                                            marginLeft: '10px'
                                        }}>
                                            {new Date(post.$createdAt).toLocaleString()}
                                        </span>
                                    </div>

                                    {/* Delete */}
                                    {post.userId === user.id && (
                                        <button
                                            onClick={() => handleDeletePost(post.$id)}
                                            style={{
                                                backgroundColor: '#ff4444',
                                                color: 'white',
                                                border: 'none',
                                                padding: '5px 10px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>

                                {/* Content */}
                                <p style={{ margin: '10px 0', lineHeight: '1.6' }}>
                                    {post.content}
                                </p>

                                {/* Footer */}
                                <div style={{ fontSize: '12px', color: '#666' }}>
                                    Post ID: {post.$id.substring(0, 8)}...
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Debug Info */}
            <div style={{
                marginTop: '50px',
                padding: '20px',
                fontSize: '14px'
            }}>
                <h4>Debug Info</h4>
                <p><strong>User:</strong> {user.name} (ID: {user.id})</p>
                <p><strong>Posts in DB:</strong> {posts.length}</p>
                <p><strong>Your Posts:</strong> {posts.filter(p => p.userId === user.id).length}</p>
                <p><strong>Check console (F12)</strong> for logs</p>
            </div>

            {/* Navigation */}
            <div style={{ marginTop: '30px', textAlign: 'center' }}>
                <a href="/" style={{ color: '#0070f3' }}>
                    Back to home
                </a>
            </div>

        </div>
    );
}