package org.example.elearningbackend.service;

import org.example.elearningbackend.model.Course;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class CourseService {

    private final List<Course> courses = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public CourseService() {
        // Initialize with sample courses
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Introduction to Java",
            "Learn the basics of Java programming language",
            "Dr. Smith",
            40));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Spring Boot Masterclass",
            "Master Spring Boot framework and microservices",
            "Prof. Johnson",
            60));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "React for Beginners",
            "Build modern web apps with React and Next.js",
            "Dr. Williams",
            35));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Python Programming",
            "Complete Python programming from scratch",
            "Dr. Anderson",
            50));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Database Design & SQL",
            "Learn SQL and database design principles",
            "Prof. Martinez",
            45));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Web Security Fundamentals",
            "OAuth2, JWT, and modern security practices",
            "Dr. Brown",
            30));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Docker & Kubernetes",
            "Containerization and orchestration with Docker and K8s",
            "Prof. Taylor",
            55));
        courses.add(new Course(idGenerator.getAndIncrement(),
            "Machine Learning Basics",
            "Introduction to AI and Machine Learning",
            "Dr. Lee",
            70));
    }

    public List<Course> getAllCourses() {
        return new ArrayList<>(courses);
    }

    public Course addCourse(Course course) {
        course.setId(idGenerator.getAndIncrement());
        courses.add(course);
        return course;
    }

    public Course getCourseById(Long id) {
        return courses.stream()
                .filter(c -> c.getId().equals(id))
                .findFirst()
                .orElse(null);
    }
}

