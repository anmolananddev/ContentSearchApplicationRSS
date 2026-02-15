import React from 'react';

const ArticleCard = ({ article }) => {
    const { title, link, pubDate, source, description, imageUrl } = article;

    return (
        <div className="article-card">
            <div className="card-image-wrapper">
                <img
                    src={imageUrl || 'https://placehold.co/600x400?text=News'}
                    alt={title}
                    className="card-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400?text=News' }}
                />
            </div>

            <div className="card-content">
                <div className="card-meta">
                    <span className="source-badge">{source || 'Unknown Source'}</span>
                    <span className="publish-date">{pubDate}</span>
                </div>

                <h3 className="card-title">
                    <a href={link} target="_blank" rel="noopener noreferrer">{title}</a>
                </h3>

                <p className="card-description">
                    {description ? (description.length > 150 ? description.substring(0, 150) + '...' : description) : 'No description available.'}
                </p>

                <a href={link} target="_blank" rel="noopener noreferrer" className="read-more-btn">
                    Read Full Article &rarr;
                </a>
            </div>
        </div>
    );
};

export default ArticleCard;
