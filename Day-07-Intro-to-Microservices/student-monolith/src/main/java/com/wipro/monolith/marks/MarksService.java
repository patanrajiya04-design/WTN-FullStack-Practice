package com.wipro.monolith.marks;

import com.wipro.monolith.common.BadRequestException;
import com.wipro.monolith.common.NotFoundException;
import com.wipro.monolith.course.Course;
import com.wipro.monolith.course.CourseRepository;
import com.wipro.monolith.student.Student;
import com.wipro.monolith.student.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class MarksService {

    private final MarksRepository repository;
    private final StudentRepository students;   // Marks module uses the Student module
    private final CourseRepository courses;     // and the Course module

    public MarksService(MarksRepository repository, StudentRepository students, CourseRepository courses) {
        this.repository = repository;
        this.students = students;
        this.courses = courses;
    }

    public List<Marks> findAll() { return repository.findAll(); }

    public List<Marks> byStudent(Long studentId) { return repository.findByStudentStudentId(studentId); }

    public Marks create(Long studentId, Long courseId, double score) {
        Student student = students.findById(studentId)
                .orElseThrow(() -> new BadRequestException("Student " + studentId + " does not exist"));
        Course course = courses.findById(courseId)
                .orElseThrow(() -> new BadRequestException("Course " + courseId + " does not exist"));
        if (score < 0 || score > 100) {
            throw new BadRequestException("Score must be between 0 and 100");
        }
        return repository.save(new Marks(student, course, score));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Marks not found with id " + id);
        }
        repository.deleteById(id);
    }

    /** One query across modules: the strength of a monolith (one database, plain joins). */
    public Map<String, Object> report(Long studentId) {
        Student s = students.findById(studentId).orElseThrow(() -> new NotFoundException("Student not found with id " + studentId));
        List<Marks> list = repository.findByStudentStudentId(studentId);
        double avg = list.stream().mapToDouble(Marks::getScore).average().orElse(0);
        return Map.of("studentName", s.getStudentName(),
                "department", s.getDepartment().getName(),
                "results", list.stream().map(m -> Map.of("course", m.getCourse().getTitle(), "score", m.getScore(), "grade", m.getGrade())).toList(),
                "average", Math.round(avg * 100.0) / 100.0);
    }
}
