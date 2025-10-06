package com.lostandfound.Repository;

import com.lostandfound.Entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface TeamRepo extends JpaRepository<Team,Integer> {

    @Query(value = "SELECT * FROM team WHERE tid=:id",nativeQuery = true)
    List<Team> getteam(@Param("id") Integer tid);

    Optional<Team> findByEmail(String email);

    boolean existsByEmail(String email);
    boolean existsByTid(Integer tid);
}
