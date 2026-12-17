package com.wipro.student.event;

import com.wipro.student.model.Student;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

import java.time.Instant;

/**
 * Kafka PRODUCER. When a student registers we publish an event to the topic "student-events".
 * The event is plain JSON text, so any other service (written in any language) can read it.
 */
@Component
public class StudentEventPublisher {

    private static final Logger log = LoggerFactory.getLogger(StudentEventPublisher.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final String topic;

    public StudentEventPublisher(KafkaTemplate<String, String> kafkaTemplate, @Value("${app.kafka.topic}") String topic) {
        this.kafkaTemplate = kafkaTemplate;
        this.topic = topic;
    }

    public void publishRegistered(Student s) {
        String json = String.format(
                "{\"eventType\":\"STUDENT_REGISTERED\",\"studentId\":%d,\"studentName\":\"%s\",\"email\":\"%s\",\"department\":\"%s\",\"timestamp\":\"%s\"}",
                s.getStudentId(), escape(s.getStudentName()), escape(s.getEmail()), escape(s.getDepartment()), Instant.now());
        // the student id is the message key: all events of one student go to the same partition, in order
        kafkaTemplate.send(topic, String.valueOf(s.getStudentId()), json);
        log.info("Published to {}: {}", topic, json);
    }

    private static String escape(String text) {
        return text == null ? "" : text.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
