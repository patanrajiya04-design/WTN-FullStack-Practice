package com.wipro.student.exception;

/** Custom (unchecked) exception: thrown by the service, translated into an HTTP response by GlobalExceptionHandler. */
public class StudentNotFoundException extends RuntimeException {
    public StudentNotFoundException(Long id) {
        super("Student not found with id " + id);
    }
}
