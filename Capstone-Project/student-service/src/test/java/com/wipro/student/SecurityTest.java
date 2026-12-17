package com.wipro.student;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.student.event.StudentEventPublisher;
import com.wipro.student.service.CourseLookupService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/** Authentication (who are you?) and authorization (what may you do?) with REAL tokens from /auth/login. */
@SpringBootTest
@AutoConfigureMockMvc
@org.springframework.transaction.annotation.Transactional
class SecurityTest {

    @Autowired MockMvc mvc;
    @MockitoBean CourseLookupService courses;
    @MockitoBean StudentEventPublisher publisher;
    private final ObjectMapper mapper = new ObjectMapper();

    private JsonNode login(String user, String password) throws Exception {
        String body = mvc.perform(post("/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + user + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        return mapper.readTree(body);
    }

    private String bearer(String user, String password) throws Exception {
        return "Bearer " + login(user, password).get("token").asText();
    }

    @Test
    void requestWithoutTokenIs401() throws Exception {
        mvc.perform(get("/students")).andExpect(status().isUnauthorized());
    }

    @Test
    void garbageTokenIs401() throws Exception {
        mvc.perform(get("/students").header("Authorization", "Bearer not.a.token")).andExpect(status().isUnauthorized());
    }

    @Test
    void wrongPasswordIs401WithSameMessageAsUnknownUser() throws Exception {
        mvc.perform(post("/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"username\":\"admin\",\"password\":\"nope\"}"))
                .andExpect(status().isUnauthorized()).andExpect(jsonPath("$.message").value("Invalid username or password"));
        mvc.perform(post("/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"username\":\"ghost\",\"password\":\"nope\"}"))
                .andExpect(status().isUnauthorized()).andExpect(jsonPath("$.message").value("Invalid username or password"));
    }

    @Test
    void loginReturnsTokenRoleAndStudentId() throws Exception {
        JsonNode r = login("rajiya", "rajiya123");
        org.junit.jupiter.api.Assertions.assertEquals("STUDENT", r.get("role").asText());
        org.junit.jupiter.api.Assertions.assertEquals("Bearer", r.get("tokenType").asText());
        org.junit.jupiter.api.Assertions.assertTrue(r.get("studentId").asLong() > 0);
        org.junit.jupiter.api.Assertions.assertTrue(r.get("token").asText().split("\\.").length == 3, "a JWT has three parts");
    }

    @Test
    void adminCanListAndCreateStudents() throws Exception {
        String admin = bearer("admin", "admin123");
        mvc.perform(get("/students").header("Authorization", admin)).andExpect(status().isOk());
        mvc.perform(post("/students").header("Authorization", admin).contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"Meena\",\"department\":\"IT\",\"email\":\"meena@example.com\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void facultyCanReadButNotCreateOrDelete() throws Exception {
        String faculty = bearer("faculty", "faculty123");
        mvc.perform(get("/students").header("Authorization", faculty)).andExpect(status().isOk());
        mvc.perform(post("/students").header("Authorization", faculty).contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"X\",\"department\":\"IT\",\"email\":\"x@example.com\"}"))
                .andExpect(status().isForbidden());
        mvc.perform(delete("/students/1").header("Authorization", faculty)).andExpect(status().isForbidden());
    }

    @Test
    void studentSeesOnlyOwnRecord() throws Exception {
        JsonNode rajiya = login("rajiya", "rajiya123");
        JsonNode ravi = login("ravi", "ravi123");
        String token = "Bearer " + rajiya.get("token").asText();
        mvc.perform(get("/students").header("Authorization", token)).andExpect(status().isForbidden());
        mvc.perform(get("/students/" + rajiya.get("studentId").asLong()).header("Authorization", token))
                .andExpect(status().isOk()).andExpect(content().string(containsString("Rajiya")));
        mvc.perform(get("/students/" + ravi.get("studentId").asLong()).header("Authorization", token))
                .andExpect(status().isForbidden());
        mvc.perform(get("/students/" + rajiya.get("studentId").asLong() + "/notifications").header("Authorization", token))
                .andExpect(status().isOk());
        mvc.perform(get("/students/" + ravi.get("studentId").asLong() + "/notifications").header("Authorization", token))
                .andExpect(status().isForbidden());
    }

    @Test
    void onlyAdminCreatesUsers() throws Exception {
        String body = "{\"username\":\"newfaculty\",\"password\":\"secret1\",\"role\":\"FACULTY\"}";
        mvc.perform(post("/auth/users").header("Authorization", bearer("faculty", "faculty123"))
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isForbidden());
        mvc.perform(post("/auth/users").header("Authorization", bearer("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isCreated());
        login("newfaculty", "secret1");                     // the new user can log in
        mvc.perform(post("/auth/users").header("Authorization", bearer("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isConflict());
    }

    @Test
    void meEndpointReadsTheToken() throws Exception {
        mvc.perform(get("/auth/me").header("Authorization", bearer("faculty", "faculty123")))
                .andExpect(status().isOk()).andExpect(jsonPath("$.username").value("faculty")).andExpect(jsonPath("$.role").value("FACULTY"));
    }
}
