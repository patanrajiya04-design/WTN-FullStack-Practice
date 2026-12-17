package com.wipro.student;

import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** Adds sample students the first time the service starts. */
@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository repository;

    public DataLoader(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            Student rajiya = new Student("Rajiya Patan", "CSE", "rajiya@example.com");
            rajiya.getCourseIds().add(1L);
            rajiya.getCourseIds().add(2L);
            Student ravi = new Student("Ravi Kumar", "ECE", "ravi@example.com");
            ravi.getCourseIds().add(3L);
            repository.save(rajiya);
            repository.save(ravi);
            repository.save(new Student("Sneha Reddy", "CSE", "sneha@example.com"));
        }
    }
}
