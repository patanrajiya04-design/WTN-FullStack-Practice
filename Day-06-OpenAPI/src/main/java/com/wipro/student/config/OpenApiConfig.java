package com.wipro.student.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/** The title, description and version shown at the top of Swagger UI. */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management API")
                        .description("REST API to manage students, departments and courses. "
                                + "Built for the Wipro TalentNext hands-on lab (Day 06: OpenAPI documentation).")
                        .version("1.0.0")
                        .contact(new Contact().name("Student Management Team")))
                .servers(List.of(new Server().url("/").description("This server (whatever host and port the app runs on)")));
    }
}
