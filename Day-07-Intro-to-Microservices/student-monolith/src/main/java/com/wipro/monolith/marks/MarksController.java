package com.wipro.monolith.marks;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/marks")
public class MarksController {

    private final MarksService service;

    public MarksController(MarksService service) {
        this.service = service;
    }

    @GetMapping
    public List<Marks> getAll() { return service.findAll(); }

    @GetMapping("/student/{studentId}")
    public List<Marks> byStudent(@PathVariable Long studentId) { return service.byStudent(studentId); }

    @GetMapping("/report/{studentId}")
    public Map<String, Object> report(@PathVariable Long studentId) { return service.report(studentId); }

    /** Body example: {"studentId":1,"courseId":2,"score":88} */
    @PostMapping
    public ResponseEntity<Marks> create(@RequestBody Map<String, Number> body) {
        Marks saved = service.create(body.get("studentId").longValue(), body.get("courseId").longValue(),
                body.get("score").doubleValue());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
