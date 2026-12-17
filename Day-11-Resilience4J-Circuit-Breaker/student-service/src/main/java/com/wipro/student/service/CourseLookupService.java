package com.wipro.student.service;

import com.wipro.student.client.CourseClient;
import com.wipro.student.dto.CourseDto;
import feign.FeignException;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Every call to course-service goes through this class, protected by a circuit breaker.
 *
 * CLOSED    - normal: calls go through.
 * OPEN      - too many failures: calls are NOT made, the fallback answers immediately.
 * HALF_OPEN - after the wait time a few trial calls are allowed to see if course-service recovered.
 */
@Service
public class CourseLookupService {

    private static final Logger log = LoggerFactory.getLogger(CourseLookupService.class);

    private final CourseClient courseClient;

    public CourseLookupService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    public CourseDto findCourse(Long courseId) {
        return courseClient.getCourse(courseId);
    }

    /**
     * A 404 means "this course really does not exist". That is a normal answer, not an outage,
     * so we pass it on to the caller (it becomes HTTP 404). Resilience4J picks the MOST SPECIFIC fallback.
     */
    CourseDto courseFallback(Long courseId, FeignException.NotFound cause) {
        throw cause;
    }

    /** Fallback: same parameters plus the exception. Runs when the call fails or the circuit is OPEN. */
    CourseDto courseFallback(Long courseId, Throwable cause) {
        log.warn("Fallback for course {}: {}", courseId, cause.toString());
        return CourseDto.unavailable(courseId);
    }
}
