package com.wipro.course;

import org.springframework.security.test.context.support.WithMockUser;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WithMockUser(roles = "ADMIN")   // the tests call the API as an administrator; SecurityTest checks the other roles
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class CourseApiTest {

    @Autowired
    MockMvc mvc;

    @Test
    void listsSeedCourses() throws Exception {
        mvc.perform(get("/courses")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(4)));
    }

    @Test
    void getsCourseById() throws Exception {
        mvc.perform(get("/courses/1")).andExpect(status().isOk()).andExpect(jsonPath("$.title").value("Java Programming"));
    }

    @Test
    void createsCourse() throws Exception {
        mvc.perform(post("/courses").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Cloud Basics\",\"credits\":3,\"faculty\":\"Dr. Y\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void invalidCreditsIs400() throws Exception {
        mvc.perform(post("/courses").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Bad\",\"credits\":50,\"faculty\":\"Z\"}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.fieldErrors.credits").exists());
    }

    @Test
    void duplicateTitleIs409() throws Exception {
        mvc.perform(post("/courses").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Java Programming\",\"credits\":3,\"faculty\":\"Z\"}"))
                .andExpect(status().isConflict());
    }

    @Test
    void unknownCourseIs404() throws Exception {
        mvc.perform(get("/courses/999")).andExpect(status().isNotFound());
    }

    @Test
    void instanceEndpointNamesTheService() throws Exception {
        mvc.perform(get("/courses/instance")).andExpect(status().isOk()).andExpect(jsonPath("$.service").value("course-service"));
    }
}
