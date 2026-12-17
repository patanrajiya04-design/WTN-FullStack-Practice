package com.wipro.course;

import com.wipro.course.model.Course;
import com.wipro.course.repository.CourseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private final CourseRepository repository;

    public DataLoader(CourseRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            repository.saveAll(List.of(
                    new Course("Java Programming", 4, "Dr. Anand"),
                    new Course("Database Systems", 3, "Dr. Lakshmi"),
                    new Course("Web Development", 3, "Prof. Kiran"),
                    new Course("Spring Boot Microservices", 4, "Prof. Nisha")));
        }
    }
}
