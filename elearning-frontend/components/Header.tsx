'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout, roles } = useAuth();

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold">E-Learning Platform</h1>
            {roles.length > 0 && (
              <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">
                {roles
                  .filter(r => r === 'ROLE_ADMIN' || r === 'ROLE_STUDENT' || r === 'ADMIN' || r === 'STUDENT')
                  .map(r => r.replace('ROLE_', ''))
                  .join(', ')}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <div className="text-right">
                <p className="font-medium">{user.name || user.preferredUsername}</p>
                {user.email && <p className="text-sm text-blue-100">{user.email}</p>}
              </div>
            )}
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


