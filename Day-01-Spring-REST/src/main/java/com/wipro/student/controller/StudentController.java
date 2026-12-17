package com.wipro.student.controller;

import com.wipro.student.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Day 01 - REST controller.
 * Data lives in a list in memory (no database yet - that is Day 02).
 * Restarting the application resets the data.
 */
@RestController
@RequestMapping("/students")
public class StudentController {

    private final List<Student> students = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(3);

    public StudentController() {
        students.add(new Student(1L, "Rajiya Patan", "CSE", "rajiya@example.com", 88.5));
        students.add(new Student(2L, "Ravi Kumar", "ECE", "ravi@example.com", 76.0));
        students.add(new Student(3L, "Sneha Reddy", "CSE", "sneha@example.com", 92.0));
    }

    // GET /students  -> all students
    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    // GET /students/{id}  -> one student, or 404
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /students  -> create, returns 201 Created
    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        student.setStudentId(idGenerator.incrementAndGet());
        students.add(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    // PUT /students/{id}  -> replace the details of an existing student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        Optional<Student> existing = findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        Student s = existing.get();
        s.setStudentName(updated.getStudentName());
        s.setDepartment(updated.getDepartment());
        s.setEmail(updated.getEmail());
        s.setMarks(updated.getMarks());
        return ResponseEntity.ok(s);
    }

    // DELETE /students/{id}  -> 204 No Content, or 404
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        boolean removed = students.removeIf(s -> s.getStudentId().equals(id));
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    private Optional<Student> findById(Long id) {
        return students.stream().filter(s -> s.getStudentId().equals(id)).findFirst();
    }
}
