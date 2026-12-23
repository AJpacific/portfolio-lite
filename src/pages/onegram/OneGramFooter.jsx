import React from 'react';
import { Link } from 'react-router-dom';

const OneGramFooter = ({ current }) => {
  return (
    <footer className="border-t border-apple-gray-100 bg-apple-gray-50">
      <div className="max-w-apple-lg mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-caption text-apple-gray-600 leading-relaxed">
          OneGram is an independent Windows desktop app and is not affiliated with or endorsed by Telegram.
        </p>
        <nav aria-label="OneGram links" className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
          {current !== 'product' && (
            <Link to="/onegram" className="text-body-sm font-medium link-apple">
              OneGram
            </Link>
          )}
          {current !== 'privacy' && (
            <Link to="/onegram/privacy" className="text-body-sm font-medium link-apple">
              Privacy policy
            </Link>
          )}
        </nav>
      </div>
    </footer>
  );
};

export default OneGramFooter;
