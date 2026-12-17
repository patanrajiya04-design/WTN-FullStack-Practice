package com.wipro.student.controller;

import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** The controller stays tiny: no try/catch, no if-not-found. Errors are handled by GlobalExceptionHandler. */
@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Student> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) { return service.getById(id); }

    /** @Valid runs the annotations on Student (@NotBlank, @Email, ...) before this method starts. */
    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(student));
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student student) {
        return service.update(id, student);
    }

    /** PATCH /students/1/marks?value=95 */
    @PatchMapping("/{id}/marks")
    public Student updateMarks(@PathVariable Long id, @RequestParam double value) {
        return service.updateMarks(id, value);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/page")
    public Page<Student> page(@RequestParam(defaultValue = "0") int page,
                              @RequestParam(defaultValue = "3") int size,
                              @RequestParam(defaultValue = "studentName") String sortBy,
                              @RequestParam(defaultValue = "asc") String direction) {
        return service.findPage(page, size, sortBy, direction);
    }

    @PostMapping("/{studentId}/courses/{courseId}")
    public Student enroll(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.enroll(studentId, courseId);
    }
}
