package com.lostandfound.Repository;

import com.lostandfound.Entity.Uploaddocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface UploaddocumentRepo extends JpaRepository<Uploaddocument,Integer> {

    @Query(value = "SELECT * FROM uploaddocument WHERE refcode =:refcode",nativeQuery = true)
    List<Uploaddocument> getdocument(@Param("refcode") String refcode);
}
