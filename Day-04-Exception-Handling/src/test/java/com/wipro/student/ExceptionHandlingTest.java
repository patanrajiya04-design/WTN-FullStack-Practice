package com.wipro.student;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ExceptionHandlingTest {

    @Autowired MockMvc mvc;

    private static String body(String name, String email, double marks) {
        return "{\"studentName\":\"" + name + "\",\"email\":\"" + email + "\",\"marks\":" + marks + "}";
    }

    @Test
    void unknownStudentGives404() throws Exception {
        mvc.perform(get("/students/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with id 9999"));
    }

    @Test
    void invalidFieldsGive400WithFieldErrors() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(body("", "not-an-email", 150)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.studentName").value("Student name cannot be empty"))
                .andExpect(jsonPath("$.fieldErrors.email").value("Email must be a valid email address"))
                .andExpect(jsonPath("$.fieldErrors.marks").value("Marks must be between 0 and 100"));
    }

    @Test
    void duplicateEmailGives409() throws Exception {
        String json = body("Dup One", "dup@example.com", 70);
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(json)).andExpect(status().isCreated());
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").value("Conflict"));
    }

    @Test
    void invalidMarksOnPatchGives400() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(body("Mark Test", "mark@example.com", 60)))
                .andExpect(status().isCreated());
        mvc.perform(patch("/students/1/marks").param("value", "101"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void badJsonGives400() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content("{oops"))
                .andExpect(status().isBadRequest());
    }
}
