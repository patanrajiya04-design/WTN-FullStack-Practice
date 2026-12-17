package com.wipro.course.repository;

import com.wipro.course.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> {
    boolean existsByTitle(String title);

    boolean existsByTitleAndCourseIdNot(String title, Long courseId);
}
