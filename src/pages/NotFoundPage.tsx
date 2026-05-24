import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-6">
    <div className="text-center max-w-md">
      <div className="relative mb-6">
        <div className="text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-purple-600 leading-none select-none">
          404
        </div>
        <div className="absolute inset-0 text-[120px] font-black text-indigo-100 dark:text-indigo-900/30 leading-none select-none blur-sm">
          404
        </div>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Page Not Found</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        The page you're looking for doesn't exist or has been moved to another location.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors text-sm"
        >
          <Home className="w-4 h-4" /> Go to Dashboard
        </Link>
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium rounded-xl transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>
      </div>
    </div>
  </div>
);
