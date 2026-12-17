package com.wipro.student.controller;

import com.wipro.student.model.Course;
import com.wipro.student.model.Student;
import com.wipro.student.repository.CourseRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
@Tag(name = "Courses", description = "Courses and the students enrolled in them")
public class CourseController {

    private final CourseRepository repository;

    public CourseController(CourseRepository repository) {
        this.repository = repository;
    }

    @Operation(summary = "List all courses")
    @GetMapping
    public List<Course> getAll() { return repository.findAll(); }

    @Operation(summary = "Create a course")
    @PostMapping
    public ResponseEntity<Course> create(@RequestBody Course course) {
        course.setCourseId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(course));
    }

    /** Many-to-Many in action: all students enrolled in one course. */
    @Operation(summary = "List the students of one course")
    @GetMapping("/{id}/students")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Student>> students(@PathVariable Long id) {
        return repository.findById(id)
                .map(c -> ResponseEntity.ok(List.copyOf(c.getStudents())))
                .orElse(ResponseEntity.notFound().build());
    }
}
