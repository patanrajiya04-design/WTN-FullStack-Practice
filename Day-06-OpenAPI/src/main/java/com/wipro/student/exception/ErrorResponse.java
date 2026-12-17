package com.wipro.student.exception;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;
import java.util.Map;

/** The JSON body returned for every error, so clients always get the same shape. */
@Schema(description = "Standard error body returned by every failing request")
public record ErrorResponse(
        @Schema(description = "When the error happened") LocalDateTime timestamp,
        @Schema(description = "HTTP status code", example = "404") int status,
        @Schema(description = "HTTP status text", example = "Not Found") String error,
        @Schema(description = "What went wrong", example = "Student not found with id 99") String message,
        @Schema(description = "The URL that was called", example = "/students/99") String path,
        @Schema(description = "Only for validation errors: field name and its message") Map<String, String> fieldErrors) {
}
