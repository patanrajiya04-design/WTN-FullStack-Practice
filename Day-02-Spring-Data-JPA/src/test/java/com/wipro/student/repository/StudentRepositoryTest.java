package com.wipro.student.repository;

import com.wipro.student.model.Student;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class StudentRepositoryTest {

    @Autowired
    private StudentRepository repository;

    @Test
    void saveAndFindById() {
        Student saved = repository.save(new Student("Test", "CSE", "t@x.com", 70));
        assertThat(repository.findById(saved.getStudentId())).isPresent();
    }

    @Test
    void customQueriesWork() {
        repository.save(new Student("Asha", "CSE", "a@x.com", 90));
        repository.save(new Student("Bala", "ECE", "b@x.com", 50));

        assertThat(repository.findByDepartment("CSE")).hasSize(1);
        assertThat(repository.findByStudentName("Bala")).hasSize(1);
        List<Student> high = repository.findByMarksGreaterThan(60);
        assertThat(high).extracting(Student::getStudentName).containsExactly("Asha");
    }

    @Test
    void deleteById() {
        Student saved = repository.save(new Student("Del", "IT", "d@x.com", 55));
        repository.deleteById(saved.getStudentId());
        assertThat(repository.findById(saved.getStudentId())).isEmpty();
    }
}
