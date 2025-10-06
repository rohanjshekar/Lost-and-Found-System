package com.lostandfound.Repository;

import com.lostandfound.Entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeedbackRepo extends JpaRepository<Feedback, Integer> {


    boolean existsByEmail(String email);
}
