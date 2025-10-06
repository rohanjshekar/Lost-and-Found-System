package com.lostandfound.Repository;

import com.lostandfound.Entity.Metro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MetroRepo extends JpaRepository<Metro,Integer> {

    @Query("SELECT DISTINCT type FROM Metro")
    List<String> getMetroByType();

    @Query("SELECT m FROM Metro m WHERE m.type = :type")
    List<Metro> Gettype(@Param("type") String type);

}
