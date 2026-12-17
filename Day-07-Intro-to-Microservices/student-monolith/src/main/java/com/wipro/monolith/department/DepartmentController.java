package com.wipro.monolith.department;

import com.wipro.monolith.common.NotFoundException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Department module. Small enough to keep controller + repository only. */
@RestController
@RequestMapping("/departments")
public class DepartmentController {

    private final DepartmentRepository repository;

    public DepartmentController(DepartmentRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Department> getAll() { return repository.findAll(); }

    @GetMapping("/{id}")
    public Department getById(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Department not found with id " + id));
    }

    @PostMapping
    public ResponseEntity<Department> create(@Valid @RequestBody Department department) {
        department.setDepartmentId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(department));
    }

    @PutMapping("/{id}")
    public Department update(@PathVariable Long id, @Valid @RequestBody Department department) {
        Department existing = getById(id);
        existing.setName(department.getName());
        return repository.save(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        getById(id);
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
