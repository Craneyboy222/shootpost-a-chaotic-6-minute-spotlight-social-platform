import { useState, useEffect } from 'react';
import { useApi } from './useApi';

interface User {
  id: number;
  username: string;
  profileDecoration: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { get } = useApi();

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await get('/auth/user');
      setUser(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return { user, loading, error };
};