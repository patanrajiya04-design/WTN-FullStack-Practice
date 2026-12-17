package com.wipro.marks.controller;

import org.springframework.security.access.prepost.PreAuthorize;

import com.wipro.marks.model.Marks;
import com.wipro.marks.service.MarksService;
import com.wipro.marks.dto.StudentReport;
import com.wipro.marks.model.RegisteredStudent;
import com.wipro.marks.repository.RegisteredStudentRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
@Tag(name = "Marks")
public class MarksController {

    private final MarksService service;
    private final RegisteredStudentRepository registered;

    public MarksController(MarksService service, RegisteredStudentRepository registered) {
        this.service = service;
        this.registered = registered;
    }

    @Operation(summary = "List all marks")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public List<Marks> getAll() { return service.findAll(); }

    @Operation(summary = "Marks of one student")
    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #studentId)")
    public List<Marks> byStudent(@PathVariable Long studentId) { return service.byStudent(studentId); }

    @Operation(summary = "Marks scored in one course")
    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public List<Marks> byCourse(@PathVariable Long courseId) { return service.byCourse(courseId); }

    @Operation(summary = "Report card of a student", description = "Calls student-service and course-service (OpenFeign) and adds our own marks.")
    @GetMapping("/report/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #studentId)")
    public StudentReport report(@PathVariable Long studentId) {
        return service.report(studentId);
    }

    @Operation(summary = "Students received from Kafka", description = "Every STUDENT_REGISTERED event consumed from the student-events topic.")
    @GetMapping("/registered-students")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public List<RegisteredStudent> registeredStudents() {
        return registered.findAll();
    }

    @Operation(summary = "Get marks by id")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public Marks getById(@PathVariable Long id) { return service.getById(id); }

    @Operation(summary = "Add marks for a student in a course")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public ResponseEntity<Marks> create(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(marks));
    }

    @Operation(summary = "Change the score of an existing record")
    @PatchMapping("/{id}/score")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public Marks updateScore(@PathVariable Long id, @RequestParam double value) {
        return service.updateScore(id, value);
    }

    @Operation(summary = "Delete a marks record")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
