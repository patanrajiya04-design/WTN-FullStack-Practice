package com.wipro.monolith;

import com.wipro.monolith.course.Course;
import com.wipro.monolith.course.CourseRepository;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentRepository;
import com.wipro.monolith.marks.Marks;
import com.wipro.monolith.marks.MarksRepository;
import com.wipro.monolith.student.Student;
import com.wipro.monolith.student.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final DepartmentRepository departments;
    private final StudentRepository students;
    private final CourseRepository courses;
    private final MarksRepository marks;

    public DataLoader(DepartmentRepository departments, StudentRepository students, CourseRepository courses, MarksRepository marks) {
        this.departments = departments;
        this.students = students;
        this.courses = courses;
        this.marks = marks;
    }

    @Override
    public void run(String... args) {
        if (departments.count() > 0) return;
        Department cse = departments.save(new Department("CSE"));
        Department ece = departments.save(new Department("ECE"));

        Student rajiya = students.save(new Student("Rajiya Patan", "rajiya@example.com", cse));
        Student ravi = students.save(new Student("Ravi Kumar", "ravi@example.com", ece));
        students.save(new Student("Sneha Reddy", "sneha@example.com", cse));

        Course java = courses.save(new Course("Java Programming", 4));
        Course db = courses.save(new Course("Database Systems", 3));
        Course web = courses.save(new Course("Web Development", 3));

        marks.save(new Marks(rajiya, java, 92.0));
        marks.save(new Marks(rajiya, db, 85.5));
        marks.save(new Marks(ravi, web, 71.0));
    }
}
