package com.wipro.student.exception;

/** Custom (unchecked) exception: thrown by the service, translated into an HTTP response by GlobalExceptionHandler. */
public class CourseNotFoundException extends RuntimeException {
    public CourseNotFoundException(Long id) {
        super("Course not found with id " + id);
    }
}
