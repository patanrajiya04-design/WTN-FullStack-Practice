package com.wipro.marks.event;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.marks.model.RegisteredStudent;
import com.wipro.marks.repository.RegisteredStudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

/**
 * Kafka CONSUMER. Every message on the topic "student-events" arrives here.
 * We read the JSON, display it in the log and remember the student, so marks can be entered for them.
 */
@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final RegisteredStudentRepository repository;
    private final ObjectMapper mapper = new ObjectMapper();

    public StudentEventConsumer(RegisteredStudentRepository repository) {
        this.repository = repository;
    }

    @KafkaListener(topics = "${app.kafka.topic}")
    public void onStudentEvent(String message) throws Exception {
        log.info("Received student event: {}", message);
        JsonNode json = mapper.readTree(message);
        if ("STUDENT_REGISTERED".equals(json.path("eventType").asText())) {
            repository.save(new RegisteredStudent(
                    json.path("studentId").asLong(),
                    json.path("studentName").asText(),
                    json.path("email").asText(),
                    json.path("department").asText()));
        }
    }
}
