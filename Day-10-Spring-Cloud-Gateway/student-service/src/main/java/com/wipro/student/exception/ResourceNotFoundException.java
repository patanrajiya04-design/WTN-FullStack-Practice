package com.wipro.student.exception;

/** Thrown when something we look for does not exist (becomes HTTP 404). */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
