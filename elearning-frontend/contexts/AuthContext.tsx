'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import keycloak from '@/lib/keycloak';
import type Keycloak from 'keycloak-js';

interface AuthContextType {
  keycloak: Keycloak | null;
  authenticated: boolean;
  loading: boolean;
  user: UserInfo | null;
  roles: string[];
  token: string | null;
  login: () => void;
  logout: () => void;
  hasRole: (role: string) => boolean;
}

interface UserInfo {
  sub?: string;
  email?: string;
  name?: string;
  preferredUsername?: string;
  givenName?: string;
  familyName?: string;
  roles?: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    initKeycloak();
  }, []);

  const initKeycloak = async () => {
    try {
      const authenticated = await keycloak.init({
        onLoad: 'login-required',
        checkLoginIframe: false,
        pkceMethod: 'S256',
      });

      setAuthenticated(authenticated);

      if (authenticated) {
        setToken(keycloak.token || null);

        // Load user profile from backend /me endpoint
        await loadUserProfile();

        // Set up token refresh
        setInterval(() => {
          keycloak.updateToken(70).then((refreshed) => {
            if (refreshed) {
              console.log('Token refreshed');
              setToken(keycloak.token || null);
            }
          }).catch(() => {
            console.error('Failed to refresh token');
            logout();
          });
        }, 60000); // Check every minute
      }
    } catch (error) {
      console.error('Failed to initialize Keycloak', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserProfile = async () => {
    try {
      // Get user info from backend
      const response = await fetch('http://localhost:8080/api/me', {
        headers: {
          'Authorization': `Bearer ${keycloak.token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data);
        setRoles(data.roles || []);
      } else {
        // Fallback to Keycloak user info
        const profile = await keycloak.loadUserProfile();
        setUser({
          sub: profile.id,
          email: profile.email,
          name: `${profile.firstName} ${profile.lastName}`,
          preferredUsername: profile.username,
          givenName: profile.firstName,
          familyName: profile.lastName,
        });

        // Extract roles from token
        const tokenParsed = keycloak.tokenParsed as any;
        const realmRoles = tokenParsed?.realm_access?.roles || [];
        setRoles(realmRoles);
      }
    } catch (error) {
      console.error('Failed to load user profile', error);
    }
  };

  const login = () => {
    keycloak.login();
  };

  const logout = () => {
    keycloak.logout({ redirectUri: window.location.origin });
  };

  const hasRole = (role: string): boolean => {
    // Check both with and without ROLE_ prefix
    const normalizedRole = role.startsWith('ROLE_') ? role : `ROLE_${role}`;
    const roleWithoutPrefix = role.replace('ROLE_', '');

    return roles.some(r =>
      r === role ||
      r === normalizedRole ||
      r === roleWithoutPrefix
    );
  };

  const contextValue: AuthContextType = {
    keycloak,
    authenticated,
    loading,
    user,
    roles,
    token,
    login,
    logout,
    hasRole,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

