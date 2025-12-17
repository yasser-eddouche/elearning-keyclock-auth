'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

const UserProfile: React.FC = () => {
  const { user, roles } = useAuth();

  if (!user) {
    return (
      <div className="bg-gray-50 rounded-lg p-6">
        <p className="text-gray-500">Loading user information...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">User Profile</h2>

      <div className="space-y-4">
        <div className="flex items-center space-x-4 pb-4 border-b">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user.givenName?.[0] || user.name?.[0] || user.preferredUsername?.[0] || 'U'}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              {user.name || `${user.givenName} ${user.familyName}` || user.preferredUsername}
            </h3>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {user.preferredUsername && (
            <div>
              <p className="text-sm text-gray-500">Username</p>
              <p className="text-gray-800 font-medium">{user.preferredUsername}</p>
            </div>
          )}

          {user.givenName && (
            <div>
              <p className="text-sm text-gray-500">First Name</p>
              <p className="text-gray-800 font-medium">{user.givenName}</p>
            </div>
          )}

          {user.familyName && (
            <div>
              <p className="text-sm text-gray-500">Last Name</p>
              <p className="text-gray-800 font-medium">{user.familyName}</p>
            </div>
          )}

          {user.email && (
            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="text-gray-800 font-medium">{user.email}</p>
            </div>
          )}

          {user.sub && (
            <div>
              <p className="text-sm text-gray-500">User ID</p>
              <p className="text-gray-800 font-medium text-xs">{user.sub}</p>
            </div>
          )}

          <div>
            <p className="text-sm text-gray-500">Roles</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {roles.filter(r => r === 'ROLE_ADMIN' || r === 'ROLE_STUDENT' || r === 'ADMIN' || r === 'STUDENT').length > 0 ? (
                roles
                  .filter(r => r === 'ROLE_ADMIN' || r === 'ROLE_STUDENT' || r === 'ADMIN' || r === 'STUDENT')
                  .map((role, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {role.replace('ROLE_', '')}
                    </span>
                  ))
              ) : (
                <span className="text-gray-500 text-sm">No roles assigned</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

