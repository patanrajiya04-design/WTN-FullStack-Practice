package com.wipro.student.exception;

import java.time.LocalDateTime;
import java.util.Map;

/** The JSON body returned for every error, so clients always get the same shape. */
public record ErrorResponse(LocalDateTime timestamp, int status, String error, String message, String path,
                            Map<String, String> fieldErrors) {
}
