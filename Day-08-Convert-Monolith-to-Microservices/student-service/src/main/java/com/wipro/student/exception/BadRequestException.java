package com.wipro.student.exception;

/** Thrown when the request breaks a business rule (becomes HTTP 400). */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
