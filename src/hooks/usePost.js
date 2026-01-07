import { useCallback, useRef, useState } from 'react';
import axios from 'axios';

const usePost = defaultConfig => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);

  const post = useCallback(
    async (url, body, config = {}) => {
      if (abortRef.current) {
        abortRef.current.abort();
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);
      setError(null);

      try {
        const response = await axios.post(url, body, {
          ...defaultConfig,
          ...config,
          signal: controller.signal,
        });
        setData(response.data);
        return response.data;
      } catch (err) {
        if (err?.name !== 'CanceledError') {
          setError(err);
        }
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [defaultConfig]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { post, data, error, loading, reset };
};

export default usePost;
