package com.wipro.student;

import com.wipro.student.client.CourseClient;
import com.wipro.student.dto.CourseDto;
import com.wipro.student.service.CourseLookupService;
import feign.FeignException;
import feign.Request;
import feign.RequestTemplate;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import com.wipro.student.event.StudentEventPublisher;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.util.Collections;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;

/** Proves the fallback works and the circuit really opens after repeated failures. */
@SpringBootTest
class CircuitBreakerTest {

    @Autowired CourseLookupService lookup;
    @Autowired CircuitBreakerRegistry registry;
    @MockitoBean CourseClient client;
    @MockitoBean StudentEventPublisher publisher;

    @Test
    void fallbackIsUsedAndCircuitOpensAfterRepeatedFailures() {
        when(client.getCourse(anyLong())).thenThrow(new RuntimeException("course-service is down"));
        CircuitBreaker breaker = registry.circuitBreaker("courseService");
        breaker.reset();
        assertThat(breaker.getState()).isEqualTo(CircuitBreaker.State.CLOSED);

        for (int i = 0; i < 5; i++) {
            CourseDto result = lookup.findCourse(1L);
            assertThat(result.fallback()).isTrue();     // the fallback answered, no exception reached the caller
        }

        assertThat(breaker.getState()).isEqualTo(CircuitBreaker.State.OPEN);
    }

    @Test
    void aMissingCourseIsNotAnOutage() {
        Request req = Request.create(Request.HttpMethod.GET, "/x", Collections.emptyMap(), null, new RequestTemplate());
        when(client.getCourse(anyLong())).thenThrow(new FeignException.NotFound("nope", req, null, Collections.emptyMap()));
        CircuitBreaker breaker = registry.circuitBreaker("courseService");
        breaker.reset();

        for (int i = 0; i < 6; i++) {
            assertThatThrownBy(() -> lookup.findCourse(99L)).isInstanceOf(FeignException.NotFound.class);
        }

        assertThat(breaker.getState()).isEqualTo(CircuitBreaker.State.CLOSED);   // 404s do not open the circuit
    }
}
