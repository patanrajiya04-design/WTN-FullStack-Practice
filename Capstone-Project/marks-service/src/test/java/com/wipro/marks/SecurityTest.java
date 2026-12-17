package com.wipro.marks;

import com.wipro.marks.client.CourseClient;
import com.wipro.marks.client.StudentClient;
import com.wipro.marks.event.MarksEventPublisher;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Who may call the marks endpoints? A student may only read his or her OWN marks. */
@SpringBootTest
@AutoConfigureMockMvc
@org.springframework.transaction.annotation.Transactional
class SecurityTest {

    @Autowired MockMvc mvc;
    @MockitoBean StudentClient studentClient;
    @MockitoBean CourseClient courseClient;
    @MockitoBean MarksEventPublisher publisher;

    private static RequestPostProcessor as(String role) {
        return jwt().authorities(new SimpleGrantedAuthority("ROLE_" + role));
    }

    /** a STUDENT token that carries studentId = 7 */
    private static RequestPostProcessor student7() {
        return jwt().jwt(j -> j.claim("studentId", 7L)).authorities(new SimpleGrantedAuthority("ROLE_STUDENT"));
    }

    @Test
    void noTokenIs401() throws Exception {
        mvc.perform(get("/marks")).andExpect(status().isUnauthorized());
    }

    @Test
    void studentCannotListAllMarks() throws Exception {
        mvc.perform(get("/marks").with(student7())).andExpect(status().isForbidden());
        mvc.perform(get("/marks/course/1").with(student7())).andExpect(status().isForbidden());
    }

    @Test
    void studentReadsOwnMarksButNotSomeoneElses() throws Exception {
        mvc.perform(get("/marks/student/7").with(student7())).andExpect(status().isOk());
        mvc.perform(get("/marks/student/8").with(student7())).andExpect(status().isForbidden());
        mvc.perform(get("/marks/report/8").with(student7())).andExpect(status().isForbidden());
    }

    @Test
    void studentCannotEnterMarks() throws Exception {
        mvc.perform(post("/marks").with(student7()).contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentId\":7,\"courseId\":1,\"score\":100}")).andExpect(status().isForbidden());
    }

    @Test
    void facultyReadsAllButOnlyAdminDeletes() throws Exception {
        mvc.perform(get("/marks").with(as("FACULTY"))).andExpect(status().isOk());
        mvc.perform(delete("/marks/1").with(as("FACULTY"))).andExpect(status().isForbidden());
        mvc.perform(delete("/marks/999").with(as("ADMIN"))).andExpect(status().isNotFound());   // allowed, but there is no such row
    }
}
