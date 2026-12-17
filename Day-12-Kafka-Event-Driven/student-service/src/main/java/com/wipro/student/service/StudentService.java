package com.wipro.student.service;

import com.wipro.student.exception.DuplicateResourceException;
import com.wipro.student.exception.ResourceNotFoundException;
import com.wipro.student.exception.ServiceUnavailableException;
import com.wipro.student.dto.CourseDto;
import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import com.wipro.student.event.StudentEventPublisher;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;
    private final CourseLookupService courses;
    private final StudentEventPublisher publisher;

    public StudentService(StudentRepository repository, CourseLookupService courses, StudentEventPublisher publisher) {
        this.repository = repository;
        this.courses = courses;
        this.publisher = publisher;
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
        if (saved != null) {
            publisher.publishRegistered(saved);
        }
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

    /**
     * Enrol a student in a course. The course is in another service, so we ask course-service
     * whether it exists (OpenFeign call). A missing course gives 404.
     */
    public Student enroll(Long studentId, Long courseId) {
        Student student = getById(studentId);
        CourseDto course = courses.findCourse(courseId);
        if (course.fallback()) {
            // the circuit breaker answered instead of course-service: we cannot confirm the course exists
            throw new ServiceUnavailableException("course-service is unavailable, cannot enrol right now");
        }
        student.getCourseIds().add(courseId);
        return repository.save(student);
    }

    /** Full details of the student's courses, fetched from course-service one by one. */
    public List<CourseDto> getCourseDetails(Long studentId) {
        Student student = getById(studentId);
        List<CourseDto> result = new ArrayList<>();
        for (Long courseId : student.getCourseIds()) {
            result.add(courses.findCourse(courseId));
        }
        return result;
    }
}
