package com.wipro.eureka;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "server.port=0")
class EurekaServerApplicationTest {

    @Test
    void contextLoads() {
        // passes when the Eureka server starts without errors
    }
}
