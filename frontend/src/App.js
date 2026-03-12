import React, { useState } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/players';

const emptyForm = {
  name: '',
  dateOfBirth: '',
  photoUrl: '',
  birthplace: '',
  career: '',
  numberOfMatches: '',
  score: '',
  fifties: '',
  centuries: '',
  wickets: '',
  average: '',
};

function App() {
  const [formData, setFormData] = useState(emptyForm);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit');
      setSuccess('Player info submitted successfully!');
      setFormData(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSearch = async () => {
    const query = searchQuery.trim();
    if (!query) return;
    setSearching(true);
    setError('');
    try {
      const res = await fetch(`${API}/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Search failed');
      setSearchResults(data);
      setSearched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="container">
      <h1>Player Information</h1>

      {/* Search Section */}
      <div className="search-section">
        <h2>Search Players</h2>
        <div className="search-bar">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search by name, birthplace or career..."
          />
          <button onClick={handleSearch} className="search-btn" disabled={searching}>
            {searching ? 'Searching...' : 'Search'}
          </button>
        </div>

        {error && <p className="msg error">{error}</p>}

        {searched && (
          <div className="results">
            {searchResults.length === 0 ? (
              <p className="no-results">No players found.</p>
            ) : (
              <ul className="player-list">
                {searchResults.map((p) => (
                  <li key={p.id} className="player-card">
                    <div className="player-header">
                      {p.photoUrl && (
                        <img src={p.photoUrl} alt={p.name} className="player-photo" />
                      )}
                      <div>
                        <h3>{p.name}</h3>
                        <p className="meta">{p.birthplace} &bull; DOB: {p.dateOfBirth}</p>
                        <p className="career-text">{p.career}</p>
                      </div>
                    </div>
                    <div className="stats-grid">
                      <div className="stat"><span>Matches</span><strong>{p.numberOfMatches}</strong></div>
                      <div className="stat"><span>Score</span><strong>{p.score}</strong></div>
                      <div className="stat"><span>Fifties</span><strong>{p.fifties}</strong></div>
                      <div className="stat"><span>Centuries</span><strong>{p.centuries}</strong></div>
                      <div className="stat"><span>Wickets</span><strong>{p.wickets}</strong></div>
                      <div className="stat"><span>Average</span><strong>{p.average}</strong></div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Form Section */}
      <div className="form-section">
        <h2>Add New Player</h2>
        {success && <p className="msg success">{success}</p>}
        {error && <p className="msg error">{error}</p>}
        <form onSubmit={handleSubmit} className="form">

          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter player name" required />
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Photo URL</label>
            <input type="url" name="photoUrl" value={formData.photoUrl} onChange={handleChange} placeholder="https://example.com/photo.jpg" />
          </div>

          <div className="form-group">
            <label>Birthplace</label>
            <input type="text" name="birthplace" value={formData.birthplace} onChange={handleChange} placeholder="Enter birthplace" required />
          </div>

          <div className="form-group">
            <label>Career</label>
            <textarea name="career" value={formData.career} onChange={handleChange} placeholder="Describe player career" rows={3} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Number of Matches</label>
              <input type="number" name="numberOfMatches" value={formData.numberOfMatches} onChange={handleChange} placeholder="0" min="0" required />
            </div>
            <div className="form-group">
              <label>Score</label>
              <input type="number" name="score" value={formData.score} onChange={handleChange} placeholder="0" min="0" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fifties</label>
              <input type="number" name="fifties" value={formData.fifties} onChange={handleChange} placeholder="0" min="0" required />
            </div>
            <div className="form-group">
              <label>Centuries</label>
              <input type="number" name="centuries" value={formData.centuries} onChange={handleChange} placeholder="0" min="0" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Wickets</label>
              <input type="number" name="wickets" value={formData.wickets} onChange={handleChange} placeholder="0" min="0" required />
            </div>
            <div className="form-group">
              <label>Average</label>
              <input type="number" name="average" value={formData.average} onChange={handleChange} placeholder="0.00" min="0" step="0.01" required />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Player Info'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
