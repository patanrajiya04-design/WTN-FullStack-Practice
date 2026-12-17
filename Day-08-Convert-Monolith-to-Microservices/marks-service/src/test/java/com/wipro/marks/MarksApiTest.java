package com.wipro.marks;

import org.junit.jupiter.api.BeforeEach;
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

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MarksApiTest {

    @Autowired
    MockMvc mvc;


    @Test
    void listsSeedMarks() throws Exception {
        mvc.perform(get("/marks")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(3)));
    }

    @Test
    void gradeIsCalculated() throws Exception {
        mvc.perform(get("/marks/student/1")).andExpect(status().isOk())
                .andExpect(jsonPath("$[0].grade").value("A+"))
                .andExpect(jsonPath("$[1].grade").value("A"));
    }

    @Test
    void createsMarks() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":3,\"courseId\":4,\"score\":66}"))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.grade").value("C"));
    }

    @Test
    void scoreAbove100IsRejected() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":3,\"courseId\":4,\"score\":101}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.fieldErrors.score").exists());
    }

    @Test
    void duplicateStudentCoursePairIs409() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":1,\"courseId\":1,\"score\":50}"))
                .andExpect(status().isConflict());
    }
}
