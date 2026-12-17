package com.wipro.monolith.student;

import com.wipro.monolith.common.BadRequestException;
import com.wipro.monolith.common.NotFoundException;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;
    private final DepartmentRepository departments;   // the Student module uses the Department module directly

    public StudentService(StudentRepository repository, DepartmentRepository departments) {
        this.repository = repository;
        this.departments = departments;
    }

    public List<Student> findAll() { return repository.findAll(); }

    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Student not found with id " + id));
    }

    public Student create(Student student) {
        student.setStudentId(null);
        student.setDepartment(resolveDepartment(student.getDepartment()));
        return repository.save(student);
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        existing.setStudentName(updated.getStudentName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(resolveDepartment(updated.getDepartment()));
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }

    private Department resolveDepartment(Department given) {
        if (given == null || given.getDepartmentId() == null) {
            throw new BadRequestException("A department with a departmentId is required");
        }
        return departments.findById(given.getDepartmentId())
                .orElseThrow(() -> new BadRequestException("Department " + given.getDepartmentId() + " does not exist"));
    }
}
