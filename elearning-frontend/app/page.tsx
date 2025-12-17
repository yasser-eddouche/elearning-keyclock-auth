'use client';

import Header from '@/components/Header';
import CoursesList from '@/components/CoursesList';
import CourseManagement from '@/components/CourseManagement';
import UserProfile from '@/components/UserProfile';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const { loading, authenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Initializing authentication...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* User Profile Section */}
          <UserProfile />

          {/* Courses List Section - Available to STUDENT and ADMIN */}
          <div className="bg-gray-50 rounded-lg p-6">
            <CoursesList />
          </div>

          {/* Course Management Section - ADMIN Only */}
          <CourseManagement />
        </div>
      </main>
    </div>
  );
}
