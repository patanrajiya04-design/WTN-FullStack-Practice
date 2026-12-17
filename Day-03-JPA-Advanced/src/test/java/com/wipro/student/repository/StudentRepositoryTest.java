package com.wipro.student.repository;

import com.wipro.student.model.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class StudentRepositoryTest {

    @Autowired StudentRepository students;
    @Autowired DepartmentRepository departments;
    @Autowired CourseRepository courses;

    @BeforeEach
    void setUp() {
        Department cse = departments.save(new Department("CSE"));
        Department ece = departments.save(new Department("ECE"));
        Course java = courses.save(new Course("Java", 4));

        Student a = new Student("Asha", "a@x.com", 90, cse, new Address("s1", "Vijayawada", "1"));
        Student b = new Student("Bala", "b@x.com", 60, cse, new Address("s2", "Guntur", "2"));
        Student c = new Student("Chitra", "c@x.com", 75, ece, new Address("s3", "Vijayawada", "3"));
        a.getCourses().add(java);
        students.save(a); students.save(b); students.save(c);
    }

    @Test
    void paginationReturnsRequestedPage() {
        Page<Student> page = students.findAll(PageRequest.of(0, 2, Sort.by("studentName")));
        assertThat(page.getContent()).hasSize(2);
        assertThat(page.getTotalElements()).isEqualTo(3);
        assertThat(page.getTotalPages()).isEqualTo(2);
    }

    @Test
    void sortsByMarksDescending() {
        var sorted = students.findAll(Sort.by("marks").descending());
        assertThat(sorted).extracting(Student::getStudentName).containsExactly("Asha", "Chitra", "Bala");
    }

    @Test
    void findsStudentsOfADepartment() {
        assertThat(students.findByDepartmentName("CSE")).hasSize(2);
    }

    @Test
    void jpqlQueriesWork() {
        assertThat(students.findTopScorers(70)).extracting(Student::getStudentName).containsExactly("Asha", "Chitra");
        assertThat(students.searchByName("ch")).hasSize(1);
        assertThat(students.findByCourseTitle("Java")).hasSize(1);
        assertThat(students.findByCity("Vijayawada")).hasSize(2);
        assertThat(students.departmentStatistics()).hasSize(2);
    }
}
