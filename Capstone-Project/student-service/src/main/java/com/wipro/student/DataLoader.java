package com.wipro.student;

import com.wipro.student.model.AppUser;
import com.wipro.student.model.Student;
import com.wipro.student.repository.AppUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.wipro.student.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** Adds sample students and practice logins the first time the service starts. */
@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository repository;
    private final AppUserRepository users;
    private final PasswordEncoder encoder;

    public DataLoader(StudentRepository repository, AppUserRepository users, PasswordEncoder encoder) {
        this.repository = repository;
        this.users = users;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            Student rajiya = new Student("Rajiya Patan", "CSE", "rajiya@example.com");
            rajiya.getCourseIds().add(1L);
            rajiya.getCourseIds().add(2L);
            Student ravi = new Student("Ravi Kumar", "ECE", "ravi@example.com");
            ravi.getCourseIds().add(3L);
            rajiya = repository.save(rajiya);
            ravi = repository.save(ravi);
            repository.save(new Student("Sneha Reddy", "CSE", "sneha@example.com"));
            // PRACTICE LOGINS (change or delete them in a real system)
            users.save(new AppUser("rajiya", encoder.encode("rajiya123"), "STUDENT", rajiya.getStudentId()));
            users.save(new AppUser("ravi", encoder.encode("ravi123"), "STUDENT", ravi.getStudentId()));
        }
        if (users.count() == 0 || !users.existsByUsername("admin")) {
            users.save(new AppUser("admin", encoder.encode("admin123"), "ADMIN", null));
            users.save(new AppUser("faculty", encoder.encode("faculty123"), "FACULTY", null));
        }
    }
}
