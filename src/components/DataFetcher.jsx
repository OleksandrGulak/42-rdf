import { useEffect, useState } from 'react';
import axios from 'axios';

const DataFetcher = ({ id }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        await new Promise((resolve) => setTimeout(resolve, 2000)); // ⏳ Затримка 2 сек
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        setData(response.data);
      } catch (err) {
        setError('❌ Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p>⏳ Loading data (2 sec)...</p>;
  if (error) return <p>{error}</p>;
  if (!data) return <p>No data yet.</p>;

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
      <h3>{data.title}</h3>
      <p>{data.body}</p>
    </div>
  );
};

export default DataFetcher;