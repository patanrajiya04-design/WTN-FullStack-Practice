package com.wipro.marks;

import org.springframework.security.test.context.support.WithMockUser;
import com.wipro.marks.client.CourseClient;
import com.wipro.marks.client.StudentClient;
import com.wipro.marks.dto.CourseDto;
import com.wipro.marks.dto.StudentDto;
import feign.FeignException;
import feign.Request;
import feign.RequestTemplate;
import java.util.Collections;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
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

@WithMockUser(roles = "ADMIN")   // the tests call the API as an administrator; SecurityTest checks the other roles
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MarksApiTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    com.wipro.marks.event.MarksEventPublisher publisher;

    @MockitoBean
    StudentClient studentClient;

    @MockitoBean
    CourseClient courseClient;


    @BeforeEach
    void stubOtherServices() {
        // pretend student-service and course-service know ids 1..9 only
        when(studentClient.getStudent(anyLong())).thenAnswer(i -> {
            Long id = i.getArgument(0);
            if (id > 9) throw notFound();
            return new StudentDto(id, "Student " + id, "CSE", "s" + id + "@x.com");
        });
        when(courseClient.getCourse(anyLong())).thenAnswer(i -> {
            Long id = i.getArgument(0);
            if (id > 9) throw notFound();
            return new CourseDto(id, "Course " + id, 3, "Dr. X");
        });
    }

    private FeignException notFound() {
        Request req = Request.create(Request.HttpMethod.GET, "/x", Collections.emptyMap(), null, new RequestTemplate());
        return new FeignException.NotFound("not found", req, null, Collections.emptyMap());
    }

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

    @Test
    void unknownStudentIsRejected() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":99,\"courseId\":1,\"score\":70}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Student 99 does not exist in student-service"));
    }

    @Test
    void unknownCourseIsRejected() throws Exception {
        mvc.perform(post("/marks").contentType(MediaType.APPLICATION_JSON).content("{\"studentId\":1,\"courseId\":99,\"score\":70}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Course 99 does not exist in course-service"));
    }

    @Test
    void reportCombinesDataFromOtherServices() throws Exception {
        mvc.perform(get("/marks/report/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Student 1"))
                .andExpect(jsonPath("$.results", hasSize(2)))
                .andExpect(jsonPath("$.results[0].courseTitle").value("Course 1"));
    }
}
