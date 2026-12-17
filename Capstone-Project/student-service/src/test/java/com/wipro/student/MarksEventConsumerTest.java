package com.wipro.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.student.event.MarksEventConsumer;
import com.wipro.student.model.Notification;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The notification text, checked without Kafka and without a database. */
class MarksEventConsumerTest {

    private final MarksEventConsumer consumer = new MarksEventConsumer(null);
    private final ObjectMapper mapper = new ObjectMapper();

    @Test
    void marksAddedBecomesANotification() throws Exception {
        Notification n = consumer.toNotification(mapper.readTree(
                "{\"eventType\":\"MARKS_ADDED\",\"studentId\":4,\"courseId\":2,\"courseTitle\":\"Java\",\"score\":91.5,\"grade\":\"A+\"}"));
        assertEquals(4L, n.getStudentId());
        assertEquals("Your marks for Java were published: 91.5 (grade A+)", n.getMessage());
    }

    @Test
    void marksUpdatedSaysUpdated() throws Exception {
        Notification n = consumer.toNotification(mapper.readTree(
                "{\"eventType\":\"MARKS_UPDATED\",\"studentId\":4,\"courseTitle\":\"Java\",\"score\":70,\"grade\":\"B\"}"));
        assertEquals("Your marks for Java were updated: 70.0 (grade B)", n.getMessage());
    }
}
