package com.wipro.student.controller;

import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.model.Student;
import com.wipro.student.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Web-layer test: only the controller (and the exception handler) start.
 * The service is replaced by a Mockito mock, so we test HTTP behaviour in isolation.
 */
@WebMvcTest(StudentController.class)
class StudentControllerWebLayerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private StudentService service;

    @Test
    void returnsStudentFromMockedService() throws Exception {
        Student s = new Student();
        s.setStudentId(7L);
        s.setStudentName("Mocked Student");
        when(service.getById(7L)).thenReturn(s);

        mockMvc.perform(get("/students/7"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Mocked Student"));

        verify(service).getById(7L);
    }

    @Test
    void exceptionFromServiceBecomes404() throws Exception {
        when(service.getById(8L)).thenThrow(new StudentNotFoundException(8L));

        mockMvc.perform(get("/students/8"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
