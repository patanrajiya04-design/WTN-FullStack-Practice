package com.wipro.marks.dto;

import java.util.List;

/** Built from THREE services: student-service (name), course-service (titles) and our own marks table. */
public record StudentReport(Long studentId, String studentName, String department, List<MarkLine> results,
                            double average) {
}
