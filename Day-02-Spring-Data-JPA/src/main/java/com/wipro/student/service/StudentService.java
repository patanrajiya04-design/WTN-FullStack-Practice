package com.wipro.student.service;

import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() { return repository.findAll(); }

    public Optional<Student> findById(Long id) { return repository.findById(id); }

    public Student save(Student student) { return repository.save(student); }

    public Optional<Student> update(Long id, Student updated) {
        return repository.findById(id).map(existing -> {
            existing.setStudentName(updated.getStudentName());
            existing.setDepartment(updated.getDepartment());
            existing.setEmail(updated.getEmail());
            existing.setMarks(updated.getMarks());
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }

    public List<Student> findByDepartment(String department) { return repository.findByDepartment(department); }

    public List<Student> findByStudentName(String name) { return repository.findByStudentName(name); }

    public List<Student> findByMarksGreaterThan(double marks) { return repository.findByMarksGreaterThan(marks); }
}
