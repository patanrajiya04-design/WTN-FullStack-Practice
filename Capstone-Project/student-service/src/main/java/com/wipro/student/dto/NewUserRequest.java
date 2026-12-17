package com.wipro.student.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record NewUserRequest(
        @NotBlank(message = "Username is required") @Size(min = 3, max = 50, message = "Username needs 3 to 50 characters") String username,
        @NotBlank(message = "Password is required") @Size(min = 6, message = "Password needs at least 6 characters") String password,
        @Pattern(regexp = "ADMIN|FACULTY|STUDENT", message = "Role must be ADMIN, FACULTY or STUDENT") String role,
        Long studentId) { }
