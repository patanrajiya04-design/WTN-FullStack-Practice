package com.wipro.marks.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "marks", uniqueConstraints = @UniqueConstraint(columnNames = {"student_id", "course_id"}))
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long marksId;

    /** Only the id of the student: the Student itself lives in student-service. */
    @NotNull(message = "studentId is required")
    @Column(name = "student_id")
    private Long studentId;

    /** Only the id of the course: the Course itself lives in course-service. */
    @NotNull(message = "courseId is required")
    @Column(name = "course_id")
    private Long courseId;

    @DecimalMin(value = "0.0", message = "Score must be between 0 and 100")
    @DecimalMax(value = "100.0", message = "Score must be between 0 and 100")
    private double score;

    public Marks() { }

    public Marks(Long studentId, Long courseId, double score) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
    }

    /** Calculated, not stored in the database (@Transient). It still appears in the JSON. */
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
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }
}
