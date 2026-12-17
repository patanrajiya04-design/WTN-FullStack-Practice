package com.wipro.monolith.student;

import com.wipro.monolith.department.Department;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentId;

    @NotBlank(message = "Student name cannot be empty")
    private String studentName;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid email address")
    @Column(unique = true)
    private String email;

    /**
     * DEPENDENCY: Student -> Department. In a monolith this is a real database foreign key
     * (students.department_id references departments.department_id), checked by MySQL itself.
     */
    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    public Student() { }

    public Student(String studentName, String email, Department department) {
        this.studentName = studentName;
        this.email = email;
        this.department = department;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }
}
