package com.wipro.student.controller;

import org.springframework.security.access.prepost.PreAuthorize;

import com.wipro.student.dto.CourseDto;
import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@Tag(name = "Students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @Operation(summary = "List all students")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public List<Student> getAll() { return service.findAll(); }

    @Operation(summary = "Get a student by id")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #id)")
    public Student getById(@PathVariable Long id) { return service.getById(id); }

    @Operation(summary = "Register a student")
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(student));
    }

    @Operation(summary = "Update a student")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student student) {
        return service.update(id, student);
    }

    @Operation(summary = "Delete a student")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Enrol a student in a course")
    @PostMapping("/{studentId}/courses/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public Student enroll(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.enroll(studentId, courseId);
    }

    @Operation(summary = "Course details of a student", description = "Fetched from course-service (OpenFeign + LoadBalancer).")
    @GetMapping("/{id}/courses")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #id)")
    public List<CourseDto> courses(@PathVariable Long id) {
        return service.getCourseDetails(id);
    }
}
