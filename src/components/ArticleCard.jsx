import { useState } from 'react';
import PropTypes from 'prop-types';

export default function ArticleCard({ article }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-bold mb-2">{article.title}</h2>

      <div className={`text-gray-600 ${!isExpanded ? 'line-clamp-4' : ''}`}>
        {article?.content}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium focus:outline-none"
      >
        {isExpanded ? 'Read Less' : 'Read More'}
      </button>

      {article.isUpdated && (
        <span className="inline-block mt-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
          Updated Article
        </span>
      )}
    </div>
  );
}

ArticleCard.propTypes = {
  article: PropTypes.shape({
    title: PropTypes.string.isRequired,
    content: PropTypes.string,
    isUpdated: PropTypes.bool,
  }).isRequired,
};