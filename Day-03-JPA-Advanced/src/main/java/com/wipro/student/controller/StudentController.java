package com.wipro.student.controller;

import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import com.wipro.student.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService service;
    private final StudentRepository repository;

    public StudentController(StudentService service, StudentRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    // ---------- basic CRUD ----------
    @GetMapping
    public List<Student> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return service.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        student.setStudentId(null);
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

    // ---------- Exercise 1: pagination and sorting ----------

    /** GET /students/page?page=0&size=3&sortBy=marks&direction=desc */
    @GetMapping("/page")
    public Page<Student> page(@RequestParam(defaultValue = "0") int page,
                              @RequestParam(defaultValue = "3") int size,
                              @RequestParam(defaultValue = "studentName") String sortBy,
                              @RequestParam(defaultValue = "asc") String direction) {
        return service.findPage(page, size, sortBy, direction);
    }

    @GetMapping("/sort/name")
    public List<Student> sortByName(@RequestParam(defaultValue = "asc") String direction) {
        return service.sortedBy("studentName", direction);
    }

    @GetMapping("/sort/marks")
    public List<Student> sortByMarks(@RequestParam(defaultValue = "desc") String direction) {
        return service.sortedBy("marks", direction);
    }

    /** GET /students/department/CSE?page=0&size=2 */
    @GetMapping("/department/{name}")
    public Page<Student> byDepartment(@PathVariable String name,
                                      @RequestParam(defaultValue = "0") int page,
                                      @RequestParam(defaultValue = "10") int size) {
        return service.findByDepartment(name, PageRequest.of(page, size));
    }

    // ---------- Exercise 2: relationships ----------

    @PostMapping("/{studentId}/courses/{courseId}")
    public ResponseEntity<Student> enroll(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.enroll(studentId, courseId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{studentId}/courses/{courseId}")
    public ResponseEntity<Student> unenroll(@PathVariable Long studentId, @PathVariable Long courseId) {
        return service.unenroll(studentId, courseId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // ---------- Exercise 3: custom JPQL queries ----------

    @GetMapping("/top-scorers")
    public List<Student> topScorers(@RequestParam(defaultValue = "85") double min) {
        return repository.findTopScorers(min);
    }

    @GetMapping("/search")
    public List<Student> search(@RequestParam String keyword) { return repository.searchByName(keyword); }

    @GetMapping("/by-course")
    public List<Student> byCourse(@RequestParam String title) { return repository.findByCourseTitle(title); }

    @GetMapping("/by-city")
    public List<Student> byCity(@RequestParam String city) { return repository.findByCity(city); }

    @GetMapping("/statistics")
    public List<Map<String, Object>> statistics() {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Object[] row : repository.departmentStatistics()) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("department", row[0]);
            m.put("averageMarks", Math.round(((Double) row[1]) * 100.0) / 100.0);
            m.put("studentCount", row[2]);
            result.add(m);
        }
        return result;
    }
}
