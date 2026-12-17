package com.wipro.student.exception;

/** Thrown when another service we depend on cannot answer right now (becomes HTTP 503). */
public class ServiceUnavailableException extends RuntimeException {
    public ServiceUnavailableException(String message) {
        super(message);
    }
}
