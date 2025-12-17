package org.example.elearningbackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoResponse {
    private String sub;
    private String email;
    private String name;
    private String preferredUsername;
    private String givenName;
    private String familyName;
    private List<String> roles;
    private Map<String, Object> claims;
}

