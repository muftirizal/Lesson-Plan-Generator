
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <i className="fas fa-robot text-white text-xl"></i>
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Muf-<span className="text-emerald-600">Ai</span>
            </span>
          </div>
          {/* Menu removed as requested */}
          <div className="flex items-center">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">AI Lesson Planner</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
