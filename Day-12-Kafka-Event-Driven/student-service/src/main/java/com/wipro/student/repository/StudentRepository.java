package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmail(String email);

    boolean existsByEmailAndStudentIdNot(String email, Long studentId);
}
