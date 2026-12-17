package com.wipro.student.model;

import jakarta.persistence.*;

/** A person who can log in. The password is never stored: only its BCrypt hash. */
@Entity
@Table(name = "app_users")
public class AppUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false)
    private String passwordHash;

    /** ADMIN, FACULTY or STUDENT */
    @Column(nullable = false, length = 20)
    private String role;

    /** Only for role STUDENT: which student this login belongs to. */
    private Long studentId;

    public AppUser() { }

    public AppUser(String username, String passwordHash, String role, Long studentId) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.role = role;
        this.studentId = studentId;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
}
