package com.lostandfound.Repository;

import com.lostandfound.DTO.MasterDTO;
import com.lostandfound.Entity.Master;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MasterRepo extends JpaRepository<Master,Integer> {

    @Query(value = "SELECT * FROM Master WHERE msid=:id",nativeQuery = true)
    List<Master> getmaster(@Param("id") String msid);
    List<Master> findByMsid(Integer msid);

    @Query("select new com.lostandfound.DTO.MasterDTO(s.name as name,m.msid as msid,m.master as master,m.password as password,m.sid as sid,m.email as email,m.typeofstation as typeofstation)  from Master m inner join Station s on m.sid=s.sid")
    List<MasterDTO> getAllMasters();

    Optional<Master> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsBySid(Integer sid);
}
