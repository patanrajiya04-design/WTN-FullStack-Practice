package com.wipro.monolith;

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

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MonolithApiTest {

    @Autowired
    MockMvc mvc;

    @Test
    void allFourModulesAnswer() throws Exception {
        mvc.perform(get("/departments")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(2)));
        mvc.perform(get("/students")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(3)));
        mvc.perform(get("/courses")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(3)));
        mvc.perform(get("/marks")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(3)));
    }

    @Test
    void studentCarriesItsDepartment() throws Exception {
        mvc.perform(get("/students/1")).andExpect(jsonPath("$.department.name").value("CSE"));
    }

    @Test
    void studentWithUnknownDepartmentIsRejected() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"X\",\"email\":\"x@x.com\",\"department\":{\"departmentId\":99}}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void marksForUnknownStudentAreRejected() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":99,\"courseId\":1,\"score\":60}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void reportJoinsAcrossModules() throws Exception {
        mvc.perform(get("/marks/report/1")).andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Rajiya Patan"))
                .andExpect(jsonPath("$.department").value("CSE"))
                .andExpect(jsonPath("$.results", hasSize(2)));
    }

    @Test
    void validationErrorsReturn400() throws Exception {
        mvc.perform(post("/courses").contentType(MediaType.APPLICATION_JSON).content("{\"title\":\"\",\"credits\":99}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.fieldErrors.title").exists());
    }
}
