package com.wipro.student.controller;

import com.wipro.student.model.Department;
import com.wipro.student.model.Student;
import com.wipro.student.repository.DepartmentRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/departments")
@Tag(name = "Departments", description = "Departments and the students that belong to them")
public class DepartmentController {

    private final DepartmentRepository repository;

    public DepartmentController(DepartmentRepository repository) {
        this.repository = repository;
    }

    @Operation(summary = "List all departments")
    @GetMapping
    public List<Department> getAll() { return repository.findAll(); }

    @Operation(summary = "Create a department")
    @PostMapping
    public ResponseEntity<Department> create(@RequestBody Department department) {
        department.setDepartmentId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(department));
    }

    /** One-to-Many in action: all students of one department. */
    @Operation(summary = "List the students of one department")
    @GetMapping("/{id}/students")
    @Transactional(readOnly = true)
    public ResponseEntity<List<Student>> students(@PathVariable Long id) {
        return repository.findById(id)
                .map(d -> ResponseEntity.ok(List.copyOf(d.getStudents())))
                .orElse(ResponseEntity.notFound().build());
    }
}
