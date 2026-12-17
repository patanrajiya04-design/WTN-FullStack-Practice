package com.wipro.student;

import com.wipro.student.dto.CourseDto;
import com.wipro.student.exception.ServiceUnavailableException;
import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import com.wipro.student.service.CourseLookupService;
import com.wipro.student.service.StudentService;
import com.wipro.student.event.StudentEventPublisher;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/** Unit test with Mockito: the other service (course-service) is a mock, so no network is used. */
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock StudentRepository repository;
    @Mock CourseLookupService courses;
    @Mock StudentEventPublisher publisher;
    @InjectMocks StudentService service;

    @Test
    void enrollChecksTheCourseThenStoresItsId() {
        Student s = new Student("A", "CSE", "a@x.com");
        s.setStudentId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        when(courses.findCourse(7L)).thenReturn(new CourseDto(7L, "Java", 4, "Dr. X", false));
        when(repository.save(s)).thenReturn(s);

        Student result = service.enroll(1L, 7L);

        assertThat(result.getCourseIds()).containsExactly(7L);
        verify(courses).findCourse(7L);
    }

    @Test
    void courseDetailsAreFetchedFromCourseService() {
        Student s = new Student("A", "CSE", "a@x.com");
        s.setStudentId(1L);
        s.setCourseIds(Set.of(7L));
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        when(courses.findCourse(7L)).thenReturn(new CourseDto(7L, "Java", 4, "Dr. X", false));

        assertThat(service.getCourseDetails(1L)).extracting(CourseDto::title).containsExactly("Java");
    }

    @Test
    void enrolIsRejectedWhenCourseServiceIsDown() {
        Student s = new Student("A", "CSE", "a@x.com");
        s.setStudentId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        when(courses.findCourse(7L)).thenReturn(CourseDto.unavailable(7L));   // what the fallback returns

        assertThatThrownBy(() -> service.enroll(1L, 7L)).isInstanceOf(ServiceUnavailableException.class);

        verify(repository, never()).save(any());
    }

    @Test
    void creatingAStudentPublishesAnEvent() {
        Student input = new Student("A", "CSE", "new@x.com");
        when(repository.existsByEmail("new@x.com")).thenReturn(false);
        when(repository.save(input)).thenReturn(input);

        service.create(input);

        verify(publisher).publishRegistered(input);
    }
}
