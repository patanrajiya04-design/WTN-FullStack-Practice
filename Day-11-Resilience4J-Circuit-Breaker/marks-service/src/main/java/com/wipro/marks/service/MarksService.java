package com.wipro.marks.service;

import com.wipro.marks.exception.BadRequestException;
import com.wipro.marks.exception.DuplicateResourceException;
import com.wipro.marks.exception.ResourceNotFoundException;
import com.wipro.marks.model.Marks;
import com.wipro.marks.repository.MarksRepository;
import com.wipro.marks.client.CourseClient;
import com.wipro.marks.client.StudentClient;
import com.wipro.marks.dto.*;
import feign.FeignException;
import java.util.ArrayList;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository repository;
    private final StudentClient students;
    private final CourseClient courses;

    public MarksService(MarksRepository repository, StudentClient students, CourseClient courses) {
        this.repository = repository;
        this.students = students;
        this.courses = courses;
    }

    public List<Marks> findAll() { return repository.findAll(); }

    public Marks getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Marks not found with id " + id));
    }

    public List<Marks> byStudent(Long studentId) { return repository.findByStudentId(studentId); }

    public List<Marks> byCourse(Long courseId) { return repository.findByCourseId(courseId); }

    public Marks create(Marks marks) {
        // Microservice rule: before saving, ask the OTHER services whether the student and course really exist.
        try {
            students.getStudent(marks.getStudentId());
        } catch (FeignException.NotFound e) {
            throw new BadRequestException("Student " + marks.getStudentId() + " does not exist in student-service");
        }
        try {
            courses.getCourse(marks.getCourseId());
        } catch (FeignException.NotFound e) {
            throw new BadRequestException("Course " + marks.getCourseId() + " does not exist in course-service");
        }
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

    /** Combines data from three places: student-service, course-service and our own marks table. */
    public StudentReport report(Long studentId) {
        StudentDto student;
        try {
            student = students.getStudent(studentId);
        } catch (FeignException.NotFound e) {
            throw new ResourceNotFoundException("Student not found with id " + studentId);
        }
        List<MarkLine> lines = new ArrayList<>();
        double total = 0;
        for (Marks m : repository.findByStudentId(studentId)) {
            String title = courses.getCourse(m.getCourseId()).title();
            lines.add(new MarkLine(m.getCourseId(), title, m.getScore(), m.getGrade()));
            total += m.getScore();
        }
        double average = lines.isEmpty() ? 0 : Math.round(total / lines.size() * 100.0) / 100.0;
        return new StudentReport(student.studentId(), student.studentName(), student.department(), lines, average);
    }
}
