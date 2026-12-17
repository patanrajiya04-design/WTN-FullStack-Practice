package com.wipro.course;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Who may call the course endpoints? (a valid JWT is simulated for each role) */
@SpringBootTest
@AutoConfigureMockMvc
@org.springframework.transaction.annotation.Transactional
class SecurityTest {

    @Autowired MockMvc mvc;

    private static RequestPostProcessor as(String role) {
        return jwt().authorities(new SimpleGrantedAuthority("ROLE_" + role));
    }

    private static final String NEW = "{\"title\":\"Cloud Basics\",\"credits\":3,\"faculty\":\"Dr. Rao\"}";

    @Test
    void noTokenIs401() throws Exception {
        mvc.perform(get("/courses")).andExpect(status().isUnauthorized());
    }

    @Test
    void everyRoleMayReadCourses() throws Exception {
        for (String role : new String[]{"ADMIN", "FACULTY", "STUDENT"}) {
            mvc.perform(get("/courses").with(as(role))).andExpect(status().isOk());
        }
    }

    @Test
    void onlyAdminMayChangeCourses() throws Exception {
        mvc.perform(post("/courses").with(as("FACULTY")).contentType(MediaType.APPLICATION_JSON).content(NEW)).andExpect(status().isForbidden());
        mvc.perform(post("/courses").with(as("STUDENT")).contentType(MediaType.APPLICATION_JSON).content(NEW)).andExpect(status().isForbidden());
        mvc.perform(delete("/courses/1").with(as("STUDENT"))).andExpect(status().isForbidden());
        mvc.perform(post("/courses").with(as("ADMIN")).contentType(MediaType.APPLICATION_JSON).content(NEW)).andExpect(status().isCreated());
    }
}
