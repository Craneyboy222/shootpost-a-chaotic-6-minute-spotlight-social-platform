import React, { useEffect, useState } from 'react';
import { fetchCategoryDetail } from '../../services/api';
import { useParams } from 'react-router-dom';
import { Category } from '../../types';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategory = async () => {
      try {
        setLoading(true);
        const data = await fetchCategoryDetail(id);
        setCategory(data);
      } catch (err) {
        setError('Failed to load category details.');
      } finally {
        setLoading(false);
      }
    };
    loadCategory();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!category) return <div>No category found.</div>;

  return (
    <div className=\