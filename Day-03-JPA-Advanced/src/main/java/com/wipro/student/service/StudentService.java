package com.wipro.student.service;

import com.wipro.student.model.Course;
import com.wipro.student.model.Student;
import com.wipro.student.repository.CourseRepository;
import com.wipro.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repository;
    private final CourseRepository courseRepository;

    public StudentService(StudentRepository repository, CourseRepository courseRepository) {
        this.repository = repository;
        this.courseRepository = courseRepository;
    }

    public List<Student> findAll() { return repository.findAll(); }

    public Optional<Student> findById(Long id) { return repository.findById(id); }

    public Student save(Student student) { return repository.save(student); }

    public Optional<Student> update(Long id, Student updated) {
        return repository.findById(id).map(existing -> {
            existing.setStudentName(updated.getStudentName());
            existing.setEmail(updated.getEmail());
            existing.setMarks(updated.getMarks());
            if (updated.getDepartment() != null) existing.setDepartment(updated.getDepartment());
            if (updated.getAddress() != null) existing.setAddress(updated.getAddress());
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) return false;
        repository.deleteById(id);
        return true;
    }

    // ----- Exercise 1: pagination and sorting -----

    public Page<Student> findPage(int page, int size, String sortBy, String direction) {
        Sort sort = "desc".equalsIgnoreCase(direction) ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        return repository.findAll(PageRequest.of(page, size, sort));
    }

    public List<Student> sortedBy(String field, String direction) {
        Sort sort = "desc".equalsIgnoreCase(direction) ? Sort.by(field).descending() : Sort.by(field).ascending();
        return repository.findAll(sort);
    }

    public Page<Student> findByDepartment(String department, Pageable pageable) {
        return repository.findByDepartmentName(department, pageable);
    }

    // ----- Exercise 2: Many-to-Many enrolment -----

    public Optional<Student> enroll(Long studentId, Long courseId) {
        Optional<Student> student = repository.findById(studentId);
        Optional<Course> course = courseRepository.findById(courseId);
        if (student.isEmpty() || course.isEmpty()) return Optional.empty();
        student.get().getCourses().add(course.get());
        return Optional.of(repository.save(student.get()));
    }

    public Optional<Student> unenroll(Long studentId, Long courseId) {
        Optional<Student> student = repository.findById(studentId);
        if (student.isEmpty()) return Optional.empty();
        student.get().getCourses().removeIf(c -> c.getCourseId().equals(courseId));
        return Optional.of(repository.save(student.get()));
    }
}
