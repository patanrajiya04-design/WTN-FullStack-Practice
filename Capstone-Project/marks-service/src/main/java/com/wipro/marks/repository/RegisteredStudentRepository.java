package com.wipro.marks.repository;

import com.wipro.marks.model.RegisteredStudent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegisteredStudentRepository extends JpaRepository<RegisteredStudent, Long> {
}
