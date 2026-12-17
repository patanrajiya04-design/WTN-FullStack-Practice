package com.wipro.course.service;

import com.wipro.course.exception.DuplicateResourceException;
import com.wipro.course.exception.ResourceNotFoundException;
import com.wipro.course.model.Course;
import com.wipro.course.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    public List<Course> findAll() { return repository.findAll(); }

    public Course getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + id));
    }

    public Course create(Course course) {
        if (repository.existsByTitle(course.getTitle())) {
            throw new DuplicateResourceException("A course titled '" + course.getTitle() + "' already exists");
        }
        course.setCourseId(null);
        return repository.save(course);
    }

    public Course update(Long id, Course updated) {
        Course existing = getById(id);
        if (repository.existsByTitleAndCourseIdNot(updated.getTitle(), id)) {
            throw new DuplicateResourceException("A course titled '" + updated.getTitle() + "' already exists");
        }
        existing.setTitle(updated.getTitle());
        existing.setCredits(updated.getCredits());
        existing.setFaculty(updated.getFaculty());
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }
}
