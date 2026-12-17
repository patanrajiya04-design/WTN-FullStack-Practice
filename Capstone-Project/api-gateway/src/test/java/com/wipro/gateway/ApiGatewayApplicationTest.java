package com.wipro.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.gateway.route.RouteLocator;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = {"server.port=0", "eureka.client.enabled=false", "spring.cloud.discovery.enabled=false"})
class ApiGatewayApplicationTest {

    @Autowired
    RouteLocator routes;

    @Test
    void fourRoutesAreConfigured() {
        var ids = routes.getRoutes().map(r -> r.getId()).collectList().block();
        assertThat(ids).containsExactlyInAnyOrder("student-service", "course-service", "marks-service", "auth");   // "auth" = POST /api/auth/login
    }
}
