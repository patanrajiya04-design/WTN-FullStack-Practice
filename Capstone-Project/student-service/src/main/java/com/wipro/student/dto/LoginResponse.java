package com.wipro.student.dto;

public record LoginResponse(String token, String tokenType, long expiresInSeconds,
                            String username, String role, Long studentId) { }
