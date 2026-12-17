package com.wipro.student.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Integration test: the WHOLE application starts (controller + service + repository + H2 database)
 * and MockMvc sends fake HTTP requests to it. @Transactional rolls every test back, so tests stay independent.
 */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class StudentControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    private static final String NEW_STUDENT =
            "{\"studentName\":\"Asha Verma\",\"email\":\"asha@example.com\",\"marks\":81}";

    @Test
    void getAllStudentsReturnsSeedData() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(5))))
                .andExpect(jsonPath("$[*].studentName", hasItem("Rajiya Patan")));
    }

    @Test
    void createThenGetStudent() throws Exception {
        String response = mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(NEW_STUDENT))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Asha Verma"))
                .andReturn().getResponse().getContentAsString();

        String id = response.replaceAll(".*\"studentId\":(\\d+).*", "$1");

        mockMvc.perform(get("/students/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("asha@example.com"));
    }

    @Test
    void updateStudent() throws Exception {
        mockMvc.perform(put("/students/1").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Rajiya Patan\",\"email\":\"rajiya@example.com\",\"marks\":95}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(95.0));
    }

    @Test
    void deleteStudentThenItIsGone() throws Exception {
        mockMvc.perform(delete("/students/2")).andExpect(status().isNoContent());
        mockMvc.perform(get("/students/2")).andExpect(status().isNotFound());
    }

    @Test
    void unknownStudentReturns404WithMessage() throws Exception {
        mockMvc.perform(get("/students/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with id 9999"));
    }

    @Test
    void invalidBodyReturns400WithFieldErrors() throws Exception {
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"\",\"email\":\"bad\",\"marks\":150}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.studentName").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.marks").exists());
    }

    @Test
    void duplicateEmailReturns409() throws Exception {
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Copy\",\"email\":\"rajiya@example.com\",\"marks\":60}"))
                .andExpect(status().isConflict());
    }

    @Test
    void paginationReturnsRequestedPageSize() throws Exception {
        mockMvc.perform(get("/students/page").param("page", "0").param("size", "2").param("sortBy", "marks").param("direction", "desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(2)))
                .andExpect(jsonPath("$.content[0].studentName").value("Sneha Reddy"));
    }
}
