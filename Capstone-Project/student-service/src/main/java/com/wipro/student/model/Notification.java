package com.wipro.student.model;

import jakarta.persistence.*;
import java.time.Instant;

/** A message for one student, created when an event arrives from Kafka. */
@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long notificationId;

    @Column(nullable = false)
    private Long studentId;

    @Column(nullable = false, length = 500)
    private String message;

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    public Notification() { }

    public Notification(Long studentId, String message) {
        this.studentId = studentId;
        this.message = message;
    }

    public Long getNotificationId() { return notificationId; }
    public Long getStudentId() { return studentId; }
    public String getMessage() { return message; }
    public Instant getCreatedAt() { return createdAt; }
}
