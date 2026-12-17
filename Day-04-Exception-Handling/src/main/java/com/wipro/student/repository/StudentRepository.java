package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmail(String email);

    boolean existsByEmailAndStudentIdNot(String email, Long studentId);

    // ----- Day 02 derived queries -----
    List<Student> findByStudentName(String studentName);

    List<Student> findByMarksGreaterThan(double marks);

    // ----- Exercise 1: students of one department (derived query walks the relationship) -----
    List<Student> findByDepartmentName(String departmentName);

    Page<Student> findByDepartmentName(String departmentName, Pageable pageable);

    // ----- Exercise 3: custom JPQL queries (they use class and field names, not table names) -----

    @Query("SELECT s FROM Student s WHERE s.marks >= :min ORDER BY s.marks DESC")
    List<Student> findTopScorers(@Param("min") double min);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByName(@Param("keyword") String keyword);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE c.title = :title")
    List<Student> findByCourseTitle(@Param("title") String title);

    @Query("SELECT s FROM Student s WHERE s.address.city = :city")
    List<Student> findByCity(@Param("city") String city);

    @Query("SELECT d.name, AVG(s.marks), COUNT(s) FROM Student s JOIN s.department d GROUP BY d.name ORDER BY d.name")
    List<Object[]> departmentStatistics();
}
