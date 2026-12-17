package com.wipro.student.config;

import feign.RequestInterceptor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * When this service calls another service with OpenFeign, the user's JWT must travel with the call,
 * otherwise the other service answers 401. We copy the Authorization header of the incoming request.
 */
@Configuration
public class FeignAuthInterceptor {
    @Bean
    RequestInterceptor bearerTokenForwarder() {
        return template -> {
            if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes attrs) {
                String header = attrs.getRequest().getHeader("Authorization");
                if (header != null) template.header("Authorization", header);
            }
        };
    }
}
