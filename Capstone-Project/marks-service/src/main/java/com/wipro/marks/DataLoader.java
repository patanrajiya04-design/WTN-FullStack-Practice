package com.wipro.marks;

import com.wipro.marks.model.Marks;
import com.wipro.marks.repository.MarksRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private final MarksRepository repository;

    public DataLoader(MarksRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            repository.saveAll(List.of(
                    new Marks(1L, 1L, 92.0),
                    new Marks(1L, 2L, 85.5),
                    new Marks(2L, 3L, 71.0)));
        }
    }
}
