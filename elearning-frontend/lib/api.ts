import keycloak from './keycloak';

const API_BASE_URL = 'http://localhost:8080/api';

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: number;
}

export interface CourseRequest {
  title: string;
  description: string;
  instructor: string;
  duration: number;
}

class ApiService {
  private async getHeaders(): Promise<HeadersInit> {
    const token = keycloak.token;
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  }

  async getCourses(): Promise<Course[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'GET',
        headers: await this.getHeaders(),
      });

      if (response.status === 401) {
        // Token expired, try to refresh
        await keycloak.updateToken(5);
        return this.getCourses();
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch courses: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching courses:', error);
      throw error;
    }
  }

  async addCourse(course: CourseRequest): Promise<Course> {
    try {
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers: await this.getHeaders(),
        body: JSON.stringify(course),
      });

      if (response.status === 401) {
        await keycloak.updateToken(5);
        return this.addCourse(course);
      }

      if (response.status === 403) {
        throw new Error('You do not have permission to add courses. Admin role required.');
      }

      if (!response.ok) {
        throw new Error(`Failed to add course: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding course:', error);
      throw error;
    }
  }

  async getUserInfo(): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/me`, {
        method: 'GET',
        headers: await this.getHeaders(),
      });

      if (response.status === 401) {
        await keycloak.updateToken(5);
        return this.getUserInfo();
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch user info: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching user info:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();

