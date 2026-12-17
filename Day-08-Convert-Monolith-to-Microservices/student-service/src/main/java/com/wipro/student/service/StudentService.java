package com.wipro.student.service;

import com.wipro.student.exception.DuplicateResourceException;
import com.wipro.student.exception.ResourceNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() { return repository.findAll(); }

    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new DuplicateResourceException("A student with email '" + student.getEmail() + "' already exists");
        }
        student.setStudentId(null);
        Student saved = repository.save(student);
        return saved;
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        if (repository.existsByEmailAndStudentIdNot(updated.getEmail(), id)) {
            throw new DuplicateResourceException("A student with email '" + updated.getEmail() + "' already exists");
        }
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }

    /** Day 08: we only store the course id. (Day 09 will verify it with course-service.) */
    public Student enroll(Long studentId, Long courseId) {
        Student student = getById(studentId);
        student.getCourseIds().add(courseId);
        return repository.save(student);
    }
}
