package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * JpaRepository already gives us save(), findAll(), findById(), deleteById() ...
 * The three methods below are "derived queries": Spring writes the SQL from the method name.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    List<Student> findByDepartment(String department);          // WHERE department = ?

    List<Student> findByStudentName(String studentName);        // WHERE student_name = ?

    List<Student> findByMarksGreaterThan(double marks);         // WHERE marks > ?
}
