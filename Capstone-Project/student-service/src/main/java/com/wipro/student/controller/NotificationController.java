package com.wipro.student.controller;

import com.wipro.student.model.Notification;
import com.wipro.student.repository.NotificationRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class NotificationController {

    private final NotificationRepository notifications;

    public NotificationController(NotificationRepository notifications) {
        this.notifications = notifications;
    }

    /** GET /students/{id}/notifications  - the student sees his or her own, staff see everyone's */
    @GetMapping("/{id}/notifications")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #id)")
    public List<Notification> byStudent(@PathVariable Long id) {
        return notifications.findByStudentIdOrderByCreatedAtDesc(id);
    }
}
