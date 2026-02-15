import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [keyword, setKeyword] = useState('');
    const [country, setCountry] = useState('all');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ keyword, country });
    };

    return (
        <div className="search-bar-container">
            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search for articles (e.g. Technology, AI)..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />

                <select
                    className="country-select"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                >
                    <option value="all">Global News</option>
                    <option value="in">India</option>
                    <option value="us">United States</option>
                    <option value="gb">United Kingdom</option>
                    <option value="au">Australia</option>
                    <option value="ca">Canada</option>
                </select>

                <button type="submit" className="search-button">
                    Search
                </button>
            </form>
        </div>
    );
};

export default SearchBar;
