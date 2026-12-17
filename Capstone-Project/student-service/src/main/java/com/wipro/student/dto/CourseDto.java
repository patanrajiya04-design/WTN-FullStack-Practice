package com.wipro.student.dto;

/** The shape of a course as returned by course-service. */
public record CourseDto(Long courseId, String title, int credits, String faculty, boolean fallback) {

    /** Used when course-service is down: we still return something instead of an error. */
    public static CourseDto unavailable(Long courseId) {
        return new CourseDto(courseId, "Course details are temporarily unavailable", 0, null, true);
    }
}
