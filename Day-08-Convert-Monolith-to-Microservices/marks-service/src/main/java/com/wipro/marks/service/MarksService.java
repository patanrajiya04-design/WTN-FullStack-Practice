package com.wipro.marks.service;

import com.wipro.marks.exception.BadRequestException;
import com.wipro.marks.exception.DuplicateResourceException;
import com.wipro.marks.exception.ResourceNotFoundException;
import com.wipro.marks.model.Marks;
import com.wipro.marks.repository.MarksRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository repository;

    public MarksService(MarksRepository repository) {
        this.repository = repository;
    }

    public List<Marks> findAll() { return repository.findAll(); }

    public Marks getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Marks not found with id " + id));
    }

    public List<Marks> byStudent(Long studentId) { return repository.findByStudentId(studentId); }

    public List<Marks> byCourse(Long courseId) { return repository.findByCourseId(courseId); }

    public Marks create(Marks marks) {
        if (repository.existsByStudentIdAndCourseId(marks.getStudentId(), marks.getCourseId())) {
            throw new DuplicateResourceException("Marks already exist for this student and course");
        }
        marks.setMarksId(null);
        return repository.save(marks);
    }

    public Marks updateScore(Long id, double score) {
        if (score < 0 || score > 100) {
            throw new BadRequestException("Score must be between 0 and 100");
        }
        Marks existing = getById(id);
        existing.setScore(score);
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }
}
