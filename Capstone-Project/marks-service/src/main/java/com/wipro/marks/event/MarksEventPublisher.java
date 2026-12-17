package com.wipro.marks.event;

import com.wipro.marks.model.Marks;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

import java.time.Instant;

/** Kafka PRODUCER of marks-service: announces on "marks-events" that a student's marks were published or changed. */
@Component
public class MarksEventPublisher {

    private static final Logger log = LoggerFactory.getLogger(MarksEventPublisher.class);
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final String topic;

    public MarksEventPublisher(KafkaTemplate<String, String> kafkaTemplate, @Value("${app.kafka.marks-topic}") String topic) {
        this.kafkaTemplate = kafkaTemplate;
        this.topic = topic;
    }

    public void publish(String eventType, Marks m, String courseTitle) {
        String json = String.format(
                "{\"eventType\":\"%s\",\"studentId\":%d,\"courseId\":%d,\"courseTitle\":\"%s\",\"score\":%.1f,\"grade\":\"%s\",\"timestamp\":\"%s\"}",
                eventType, m.getStudentId(), m.getCourseId(), courseTitle.replace("\"", "'"), m.getScore(), m.getGrade(), Instant.now());
        try {
            kafkaTemplate.send(topic, String.valueOf(m.getStudentId()), json);
            log.info("Published to {}: {}", topic, json);
        } catch (RuntimeException e) {
            // marks are already saved; a Kafka problem must not make saving the marks fail
            log.warn("Could not publish {} event: {}", eventType, e.getMessage());
        }
    }
}
