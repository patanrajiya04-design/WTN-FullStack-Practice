package com.wipro.marks.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/** One row for every STUDENT_REGISTERED event received from Kafka. */
@Entity
@Table(name = "registered_students")
public class RegisteredStudent {

    @Id
    private Long studentId;
    private String studentName;
    private String email;
    private String department;
    private LocalDateTime receivedAt;

    public RegisteredStudent() { }

    public RegisteredStudent(Long studentId, String studentName, String email, String department) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.email = email;
        this.department = department;
        this.receivedAt = LocalDateTime.now();
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public LocalDateTime getReceivedAt() { return receivedAt; }
    public void setReceivedAt(LocalDateTime receivedAt) { this.receivedAt = receivedAt; }
}
