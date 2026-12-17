package com.wipro.student.exception;

/** Thrown when a unique value is already used (becomes HTTP 409). */
public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}
