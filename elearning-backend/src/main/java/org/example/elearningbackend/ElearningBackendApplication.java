package org.example.elearningbackend;

import org.example.elearningbackend.service.CourseService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ElearningBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(ElearningBackendApplication.class, args);
    }

    @Bean
    CommandLineRunner commandLineRunner(CourseService courseService) {
        return arguments -> {
            System.out.println("========================================");
            System.out.println("Initializing E-Learning Platform...");
            System.out.println("========================================");

            // Sample courses are already initialized in CourseService constructor
            System.out.println("✓ Sample courses loaded:");
            courseService.getAllCourses().forEach(course ->
                System.out.println("  - " + course.getTitle() + " (" + course.getDuration() + "h)")
            );

            System.out.println("========================================");
            System.out.println("E-Learning Backend is ready!");
            System.out.println("API available at: http://localhost:8080/api");
            System.out.println("========================================");
        };
    }
}
