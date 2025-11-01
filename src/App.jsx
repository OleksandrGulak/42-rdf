import { useState } from 'react';
import DataFetcher from './components/DataFetcher';

const App = () => {
  const [postId, setPostId] = useState(1);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>📡 Data Fetcher with Axios</h1>
      <label>
        Post ID:{' '}
        <input
          type="number"
          value={postId}
          min={1}
          max={100}
          onChange={(e) => setPostId(Number(e.target.value))}
        />
      </label>
      <DataFetcher id={postId} />
    </div>
  );
};

export default App;