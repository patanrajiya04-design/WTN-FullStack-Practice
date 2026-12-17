package com.wipro.student.client;

import com.wipro.student.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * OpenFeign client: we only write an interface, Feign makes the HTTP call.
 * name = "course-service" is the name registered in Eureka. Spring Cloud LoadBalancer
 * picks one running instance of that service for every call.
 */
@FeignClient(name = "course-service")
public interface CourseClient {

    @GetMapping("/courses/{id}")
    CourseDto getCourse(@PathVariable("id") Long id);
}
