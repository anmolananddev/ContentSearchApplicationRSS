import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ArticleCard from './components/ArticleCard';
import './index.css';

function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchArticles = async ({ keyword, country }) => {
    setIsLoading(true);
    setError(null);
    try {
      const backendUrl = 'http://localhost:8080/api/search';

      const queryParams = new URLSearchParams();
      if (keyword) queryParams.append('q', keyword);
      if (country && country !== 'all') queryParams.append('country', country);

      const response = await fetch(`${backendUrl}?${queryParams.toString()}`);

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();
      setArticles(data || []);

    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles({ keyword: 'technology', country: 'all' });
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <h1>ContentSearch <span className="disclaimer">(This site is only for learning purposes and is in Development Mode)</span></h1>
        </div>
      </header>

      <main className="main-content">
        <section className="search-section">
          <h2>Internet Article Search (RSS Powered)</h2>
          <SearchBar onSearch={fetchArticles} />
        </section>

        <section className="results-section">
          {isLoading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Searching the internet...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>Unable to fetch results. Ensure backend is running.</p>
              <code>{error}</code>
            </div>
          ) : articles.length === 0 ? (
            <div className="empty-state">
              <p>No results found. Try a different search term.</p>
            </div>
          ) : (
            <div className="articles-grid">
              {articles.map((article, index) => (
                <ArticleCard key={index} article={article} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} ContentSearch Application. Free & Public RSS News.</p>
      </footer>
    </div>
  );
}

export default App;
