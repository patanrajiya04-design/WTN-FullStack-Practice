package com.wipro.monolith.marks;

import com.wipro.monolith.course.Course;
import com.wipro.monolith.student.Student;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;

@Entity
@Table(name = "marks", uniqueConstraints = @UniqueConstraint(columnNames = {"student_id", "course_id"}))
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long marksId;

    /** DEPENDENCY: Marks -> Student (foreign key to the students table). */
    @ManyToOne(optional = false)
    @JoinColumn(name = "student_id")
    private Student student;

    /** DEPENDENCY: Marks -> Course (foreign key to the courses table). */
    @ManyToOne(optional = false)
    @JoinColumn(name = "course_id")
    private Course course;

    @DecimalMin(value = "0.0", message = "Score must be between 0 and 100")
    @DecimalMax(value = "100.0", message = "Score must be between 0 and 100")
    private double score;

    public Marks() { }

    public Marks(Student student, Course course, double score) {
        this.student = student;
        this.course = course;
        this.score = score;
    }

    @Transient
    public String getGrade() {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        if (score >= 50) return "D";
        return "F";
    }

    public Long getMarksId() { return marksId; }
    public void setMarksId(Long marksId) { this.marksId = marksId; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }
}
