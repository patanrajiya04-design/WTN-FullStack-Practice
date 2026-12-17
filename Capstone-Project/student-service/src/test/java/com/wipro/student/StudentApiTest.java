package com.wipro.student;

import org.springframework.security.test.context.support.WithMockUser;
import com.wipro.student.service.CourseLookupService;
import com.wipro.student.event.StudentEventPublisher;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/** Integration test: the whole service with an H2 database. Nothing else has to run. */
@WithMockUser(roles = "ADMIN")   // the tests call the API as an administrator; SecurityTest checks the other roles
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class StudentApiTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    CourseLookupService courses;

    @MockitoBean
    StudentEventPublisher publisher;

    private static final String NEW = "{\"studentName\":\"Asha\",\"department\":\"IT\",\"email\":\"asha@example.com\"}";

    @Test
    void listsSeedStudents() throws Exception {
        mvc.perform(get("/students")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(3)));
    }

    @Test
    void createsStudent() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(NEW))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.studentId").exists());
    }

    @Test
    void duplicateEmailIs409() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"X\",\"department\":\"IT\",\"email\":\"rajiya@example.com\"}"))
                .andExpect(status().isConflict());
    }

    @Test
    void invalidBodyIs400() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"\",\"department\":\"\",\"email\":\"bad\"}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.fieldErrors.email").exists());
    }

    @Test
    void unknownStudentIs404() throws Exception {
        mvc.perform(get("/students/9999")).andExpect(status().isNotFound());
    }

    @Test
    void deletesStudent() throws Exception {
        mvc.perform(delete("/students/3")).andExpect(status().isNoContent());
        mvc.perform(get("/students/3")).andExpect(status().isNotFound());
    }
}
