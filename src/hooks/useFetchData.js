import { useState, useEffect } from 'react';

const useFetchData = (apiCall) => {
  const [data, setData] = useState([]);  // Initializing data as an empty array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiCall();
        if (response.statusCode === 201) {
          setData(response.data); 
        } else {
          setError('Failed to fetch data');
        }
      } catch (err) {
        setError(err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [apiCall]);  // Re-run when the apiCall function changes

  return { data, loading, error };
};

export default useFetchData;
