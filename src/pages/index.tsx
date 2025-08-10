import React, { useEffect, useState } from 'react';
import { fetchSpotlightPost } from '../services/api';
import { Post } from '../types';
import PostComponent from '../components/PostComponent';

const HomePage: React.FC = () => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        const data = await fetchSpotlightPost();
        setPost(data);
      } catch (err) {
        setError('Failed to load spotlight post.');
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!post) return <div>No spotlight post available.</div>;

  return <PostComponent post={post} />;
};

export default HomePage;