package com.wipro.student.exception;

/** Custom (unchecked) exception: thrown by the service, translated into an HTTP response by GlobalExceptionHandler. */
public class DuplicateStudentException extends RuntimeException {
    public DuplicateStudentException(String email) {
        super("A student with email '" + email + "' already exists");
    }
}
