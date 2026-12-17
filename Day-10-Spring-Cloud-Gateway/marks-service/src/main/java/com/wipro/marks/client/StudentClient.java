package com.wipro.marks.client;

import com.wipro.marks.dto.StudentDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/** Feign client for student-service (found by name through Eureka). */
@FeignClient(name = "student-service")
public interface StudentClient {

    @GetMapping("/students/{id}")
    StudentDto getStudent(@PathVariable("id") Long id);
}
