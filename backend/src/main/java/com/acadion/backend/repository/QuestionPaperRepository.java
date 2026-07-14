package com.acadion.backend.repository;

import com.acadion.backend.entity.QuestionPaper;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface QuestionPaperRepository extends MongoRepository<QuestionPaper, String> {

    Optional<QuestionPaper> findByPaperId(String paperId);

    boolean existsByPaperId(String paperId);
}
