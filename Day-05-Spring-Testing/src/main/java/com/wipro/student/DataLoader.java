package com.wipro.student;

import com.wipro.student.model.*;
import com.wipro.student.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/** Inserts sample data the first time the app runs. */
@Component
public class DataLoader implements CommandLineRunner {

    private final StudentRepository students;
    private final DepartmentRepository departments;
    private final CourseRepository courses;

    public DataLoader(StudentRepository students, DepartmentRepository departments, CourseRepository courses) {
        this.students = students;
        this.departments = departments;
        this.courses = courses;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (departments.count() > 0) return;

        Department cse = departments.save(new Department("CSE"));
        Department ece = departments.save(new Department("ECE"));
        Department it = departments.save(new Department("IT"));

        Course java = courses.save(new Course("Java Programming", 4));
        Course db = courses.save(new Course("Database Systems", 3));
        Course web = courses.save(new Course("Web Development", 3));

        Student rajiya = new Student("Rajiya Patan", "rajiya@example.com", 88.5, cse, new Address("12 MG Road", "Vijayawada", "520001"));
        Student ravi = new Student("Ravi Kumar", "ravi@example.com", 76.0, ece, new Address("4 Temple Street", "Guntur", "522001"));
        Student sneha = new Student("Sneha Reddy", "sneha@example.com", 92.0, cse, new Address("8 Lake View", "Hyderabad", "500001"));
        Student arjun = new Student("Arjun Rao", "arjun@example.com", 64.5, it, new Address("21 Park Lane", "Vijayawada", "520002"));
        Student meena = new Student("Meena Iyer", "meena@example.com", 81.0, ece, new Address("5 Beach Road", "Visakhapatnam", "530001"));

        rajiya.getCourses().add(java);  rajiya.getCourses().add(db);
        ravi.getCourses().add(web);
        sneha.getCourses().add(java);   sneha.getCourses().add(web);
        arjun.getCourses().add(db);
        meena.getCourses().add(java);

        students.save(rajiya); students.save(ravi); students.save(sneha); students.save(arjun); students.save(meena);
    }
}
