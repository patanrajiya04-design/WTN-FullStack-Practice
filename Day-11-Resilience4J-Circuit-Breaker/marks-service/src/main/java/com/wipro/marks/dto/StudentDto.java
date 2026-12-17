package com.wipro.marks.dto;

/** A student as returned by student-service. We only declare the fields we need. */
public record StudentDto(Long studentId, String studentName, String department, String email) {
}
