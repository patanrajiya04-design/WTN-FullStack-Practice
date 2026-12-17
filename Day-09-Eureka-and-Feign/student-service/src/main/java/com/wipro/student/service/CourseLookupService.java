package com.wipro.student.service;

import com.wipro.student.client.CourseClient;
import com.wipro.student.dto.CourseDto;
import org.springframework.stereotype.Service;

/** Calls course-service through the Feign client. (Day 11 adds a circuit breaker here.) */
@Service
public class CourseLookupService {

    private final CourseClient courseClient;

    public CourseLookupService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    public CourseDto findCourse(Long courseId) {
        return courseClient.getCourse(courseId);
    }
}
