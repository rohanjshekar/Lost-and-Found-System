package com.lostandfound.Repository;

import com.lostandfound.Entity.PostLost;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostLostRepo extends JpaRepository<PostLost, Integer> {
}
