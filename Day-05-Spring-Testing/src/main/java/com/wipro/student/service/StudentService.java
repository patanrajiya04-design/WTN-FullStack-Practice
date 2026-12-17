package com.wipro.student.service;

import com.wipro.student.exception.*;
import com.wipro.student.model.Course;
import com.wipro.student.model.Student;
import com.wipro.student.repository.CourseRepository;
import com.wipro.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

/** Business rules live here. When a rule is broken the service throws a custom exception. */
@Service
public class StudentService {

    private final StudentRepository repository;
    private final CourseRepository courseRepository;

    public StudentService(StudentRepository repository, CourseRepository courseRepository) {
        this.repository = repository;
        this.courseRepository = courseRepository;
    }

    public List<Student> findAll() { return repository.findAll(); }

    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    public Student create(Student student) {
        checkMarks(student.getMarks());
        if (repository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException(student.getEmail());
        }
        student.setStudentId(null);
        return repository.save(student);
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        checkMarks(updated.getMarks());
        if (repository.existsByEmailAndStudentIdNot(updated.getEmail(), id)) {
            throw new DuplicateStudentException(updated.getEmail());
        }
        existing.setStudentName(updated.getStudentName());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        if (updated.getDepartment() != null) existing.setDepartment(updated.getDepartment());
        if (updated.getAddress() != null) existing.setAddress(updated.getAddress());
        return repository.save(existing);
    }

    /** Changes only the marks. Demonstrates InvalidMarksException for a plain request parameter. */
    public Student updateMarks(Long id, double marks) {
        Student student = getById(id);
        checkMarks(marks);
        student.setMarks(marks);
        return repository.save(student);
    }

    public void delete(Long id) {
        getById(id);                 // throws StudentNotFoundException when missing
        repository.deleteById(id);
    }

    public Page<Student> findPage(int page, int size, String sortBy, String direction) {
        Sort sort = "desc".equalsIgnoreCase(direction) ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        return repository.findAll(PageRequest.of(page, size, sort));
    }

    public Student enroll(Long studentId, Long courseId) {
        Student student = getById(studentId);
        Course course = courseRepository.findById(courseId).orElseThrow(() -> new CourseNotFoundException(courseId));
        student.getCourses().add(course);
        return repository.save(student);
    }

    private void checkMarks(double marks) {
        if (marks < 0 || marks > 100) {
            throw new InvalidMarksException(marks);
        }
    }
}
