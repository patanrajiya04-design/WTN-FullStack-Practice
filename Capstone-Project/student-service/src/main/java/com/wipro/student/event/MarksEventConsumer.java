package com.wipro.student.event;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.student.model.Notification;
import com.wipro.student.repository.NotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

/**
 * Kafka CONSUMER in student-service. marks-service publishes "MARKS_ADDED" / "MARKS_UPDATED" events;
 * we turn each one into a notification that the student can read.
 */
@Component
public class MarksEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(MarksEventConsumer.class);
    private final NotificationRepository notifications;
    private final ObjectMapper mapper = new ObjectMapper();

    public MarksEventConsumer(NotificationRepository notifications) {
        this.notifications = notifications;
    }

    @KafkaListener(topics = "${app.kafka.marks-topic}")
    public void onMarksEvent(String message) throws Exception {
        log.info("Received marks event: {}", message);
        notifications.save(toNotification(mapper.readTree(message)));
    }

    /** Public so a unit test can check the wording without Kafka. */
    public Notification toNotification(JsonNode event) {
        String type = event.path("eventType").asText();
        String verb = "MARKS_UPDATED".equals(type) ? "updated" : "published";
        String text = String.format("Your marks for %s were %s: %.1f (grade %s)",
                event.path("courseTitle").asText("a course"), verb, event.path("score").asDouble(), event.path("grade").asText());
        return new Notification(event.path("studentId").asLong(), text);
    }
}
