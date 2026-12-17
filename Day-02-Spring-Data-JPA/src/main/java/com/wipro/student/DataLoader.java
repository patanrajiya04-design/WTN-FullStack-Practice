package com.wipro.student;

import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/** Inserts sample students the first time the app runs (only if the table is empty). */
@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository repository;

    public DataLoader(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            repository.saveAll(List.of(
                    new Student("Rajiya Patan", "CSE", "rajiya@example.com", 88.5),
                    new Student("Ravi Kumar", "ECE", "ravi@example.com", 76.0),
                    new Student("Sneha Reddy", "CSE", "sneha@example.com", 92.0),
                    new Student("Arjun Rao", "IT", "arjun@example.com", 64.5),
                    new Student("Meena Iyer", "ECE", "meena@example.com", 81.0)));
        }
    }
}
