package com.wipro.student.service;

import com.wipro.student.exception.DuplicateStudentException;
import com.wipro.student.exception.InvalidMarksException;
import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.repository.CourseRepository;
import com.wipro.student.repository.StudentRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit test: StudentService is tested ALONE. The repository is a fake (mock), so no database is used.
 *  @Mock        -> creates a fake StudentRepository
 *  @InjectMocks -> creates a real StudentService and puts the fakes inside it
 */
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private StudentService service;

    private Student student(Long id, String name, String email, double marks) {
        Student s = new Student();
        s.setStudentId(id);
        s.setStudentName(name);
        s.setEmail(email);
        s.setMarks(marks);
        return s;
    }

    // ---------- Student creation ----------

    @Test
    @DisplayName("creates a student when the email is new")
    void createStudent() {
        Student input = student(null, "Asha", "asha@x.com", 80);
        when(repository.existsByEmail("asha@x.com")).thenReturn(false);
        when(repository.save(any(Student.class))).thenReturn(student(1L, "Asha", "asha@x.com", 80));

        Student saved = service.create(input);

        assertThat(saved.getStudentId()).isEqualTo(1L);
        assertThat(saved.getStudentName()).isEqualTo("Asha");
        verify(repository).save(input);                    // save() was called exactly once
    }

    @Test
    @DisplayName("rejects a duplicate email and never saves")
    void createDuplicateEmail() {
        when(repository.existsByEmail("dup@x.com")).thenReturn(true);

        assertThatThrownBy(() -> service.create(student(null, "Dup", "dup@x.com", 50)))
                .isInstanceOf(DuplicateStudentException.class)
                .hasMessageContaining("dup@x.com");

        verify(repository, never()).save(any());           // save() was NEVER called
    }

    @Test
    @DisplayName("rejects marks above 100")
    void createInvalidMarks() {
        assertThatThrownBy(() -> service.create(student(null, "Bad", "bad@x.com", 101)))
                .isInstanceOf(InvalidMarksException.class);

        verifyNoInteractions(repository);                  // failed before touching the database
    }

    // ---------- Student retrieval ----------

    @Test
    @DisplayName("returns a student by id")
    void getStudentById() {
        when(repository.findById(1L)).thenReturn(Optional.of(student(1L, "Asha", "asha@x.com", 80)));

        Student found = service.getById(1L);

        assertThat(found.getStudentName()).isEqualTo("Asha");
        verify(repository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("returns all students")
    void getAllStudents() {
        when(repository.findAll()).thenReturn(List.of(
                student(1L, "Asha", "a@x.com", 80), student(2L, "Bala", "b@x.com", 60)));

        assertThat(service.findAll()).hasSize(2);
    }

    // ---------- Student not found ----------

    @Test
    @DisplayName("throws StudentNotFoundException for an unknown id")
    void studentNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getById(99L))
                .isInstanceOf(StudentNotFoundException.class)
                .hasMessage("Student not found with id 99");
    }

    // ---------- Student deletion ----------

    @Test
    @DisplayName("deletes an existing student")
    void deleteStudent() {
        when(repository.findById(1L)).thenReturn(Optional.of(student(1L, "Asha", "a@x.com", 80)));

        service.delete(1L);

        verify(repository).deleteById(1L);
    }

    @Test
    @DisplayName("does not delete when the student does not exist")
    void deleteMissingStudent() {
        when(repository.findById(5L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.delete(5L)).isInstanceOf(StudentNotFoundException.class);

        verify(repository, never()).deleteById(any());
    }

    // ---------- Update ----------

    @Test
    @DisplayName("updates name and marks of an existing student")
    void updateStudent() {
        Student existing = student(1L, "Old", "old@x.com", 50);
        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.existsByEmailAndStudentIdNot("new@x.com", 1L)).thenReturn(false);
        when(repository.save(existing)).thenReturn(existing);

        Student result = service.update(1L, student(null, "New", "new@x.com", 90));

        assertThat(result.getStudentName()).isEqualTo("New");
        assertThat(result.getMarks()).isEqualTo(90);
    }
}
