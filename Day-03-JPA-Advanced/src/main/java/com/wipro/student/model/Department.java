package com.wipro.student.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

/** One Department has Many Students (One-to-Many). */
@Entity
@Table(name = "departments")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long departmentId;

    @Column(nullable = false, unique = true)
    private String name;

    // mappedBy = the "department" field in Student owns the foreign key
    @OneToMany(mappedBy = "department")
    @JsonIgnore   // stops JSON from looping: department -> students -> department -> ...
    private List<Student> students = new ArrayList<>();

    public Department() { }

    public Department(String name) { this.name = name; }

    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public List<Student> getStudents() { return students; }
    public void setStudents(List<Student> students) { this.students = students; }
}
