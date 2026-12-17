package com.wipro.course.controller;

import org.springframework.security.access.prepost.PreAuthorize;

import com.wipro.course.model.Course;
import com.wipro.course.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/courses")
@Tag(name = "Courses")
public class CourseController {

    private final CourseService service;
    private final String serviceName;
    private final String port;

    public CourseController(CourseService service,
                            @Value("${spring.application.name}") String serviceName,
                            @Value("${server.port}") String port) {
        this.service = service;
        this.serviceName = serviceName;
        this.port = port;
    }

    @Operation(summary = "List all courses")
    @GetMapping
    public List<Course> getAll() { return service.findAll(); }

    /**
     * Tells which running copy (instance) of the service answered.
     * Start two instances on different ports and call this through the gateway: the port alternates,
     * which shows client-side load balancing. (Must stay ABOVE /{id} in the file for readability only.)
     */
    @Operation(summary = "Which instance of course-service answered?")
    @GetMapping("/instance")
    public Map<String, String> instance() {
        return Map.of("service", serviceName, "port", port);
    }

    @Operation(summary = "Get a course by id")
    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) { return service.getById(id); }

    @Operation(summary = "Create a course")
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Course> create(@Valid @RequestBody Course course) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(course));
    }

    @Operation(summary = "Update a course")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Course update(@PathVariable Long id, @Valid @RequestBody Course course) {
        return service.update(id, course);
    }

    @Operation(summary = "Delete a course")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
