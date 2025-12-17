package org.example.elearningbackend.controller;

import lombok.RequiredArgsConstructor;
import org.example.elearningbackend.dto.CourseRequest;
import org.example.elearningbackend.dto.UserInfoResponse;
import org.example.elearningbackend.model.Course;
import org.example.elearningbackend.service.CourseService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class CourseController {

    private final CourseService courseService;

    @GetMapping("/courses")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    @PostMapping("/courses")
    @PreAuthorize("hasRole('ADMIN')")
    public Course addCourse(@RequestBody CourseRequest request) {
        Course course = new Course();
        course.setTitle(request.getTitle());
        course.setDescription(request.getDescription());
        course.setInstructor(request.getInstructor());
        course.setDuration(request.getDuration());
        return courseService.addCourse(course);
    }

    @GetMapping("/me")
    public UserInfoResponse getCurrentUser(Authentication authentication) {
        UserInfoResponse response = new UserInfoResponse();

        if (authentication instanceof JwtAuthenticationToken jwtAuth) {
            Jwt jwt = jwtAuth.getToken();

            response.setSub(jwt.getSubject());
            response.setEmail(jwt.getClaimAsString("email"));
            response.setName(jwt.getClaimAsString("name"));
            response.setPreferredUsername(jwt.getClaimAsString("preferred_username"));
            response.setGivenName(jwt.getClaimAsString("given_name"));
            response.setFamilyName(jwt.getClaimAsString("family_name"));

            // Extract roles
            List<String> roles = authentication.getAuthorities().stream()
                    .map(GrantedAuthority::getAuthority)
                    .collect(Collectors.toList());
            response.setRoles(roles);

            // Add all claims
            Map<String, Object> claims = new HashMap<>(jwt.getClaims());
            response.setClaims(claims);
        }

        return response;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "E-Learning Backend is running");
        return response;
    }
}

