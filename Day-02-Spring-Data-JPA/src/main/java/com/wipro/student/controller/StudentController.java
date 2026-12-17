package com.wipro.student.controller;

import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        student.setStudentId(null);   // the database generates the id
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(student));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> update(@PathVariable Long id, @RequestBody Student student) {
        return service.update(id, student).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return service.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    // ---- Exercise 2: custom repository methods exposed as endpoints ----

    @GetMapping("/department/{department}")
    public List<Student> byDepartment(@PathVariable String department) {
        return service.findByDepartment(department);
    }

    @GetMapping("/name/{name}")
    public List<Student> byName(@PathVariable String name) {
        return service.findByStudentName(name);
    }

    @GetMapping("/marks-above/{marks}")
    public List<Student> marksAbove(@PathVariable double marks) {
        return service.findByMarksGreaterThan(marks);
    }
}
