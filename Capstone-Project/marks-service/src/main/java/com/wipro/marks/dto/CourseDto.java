package com.wipro.marks.dto;

/** A course as returned by course-service. */
public record CourseDto(Long courseId, String title, int credits, String faculty) {
}
