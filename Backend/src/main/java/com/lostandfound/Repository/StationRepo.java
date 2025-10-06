package com.lostandfound.Repository;

import com.lostandfound.DTO.StationDTO;
import com.lostandfound.Entity.Station;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StationRepo extends JpaRepository<Station,Integer> {

    @Query("SELECT new com.lostandfound.DTO.StationDTO( m.mid as mid,s.sid as sid,m.line as line,s.name as name) FROM Metro m INNER JOIN Station s ON m.mid=s.mid WHERE m.mid=:id")
    List<StationDTO> getstation(@Param("id") Integer mid);

    @Query("SELECT new com.lostandfound.DTO.StationDTO(sid as sid,name as name,mid as mid) FROM Station WHERE mid=:id")
    List<StationDTO> getstationbyid(@Param("id") Integer mid);

    @Query("SELECT new com.lostandfound.DTO.StationDTO(name as name,code as code) FROM Station WHERE sid=:id")
    List<StationDTO> getstationid(@Param("id") Integer sid);

    @Query("SELECT new com.lostandfound.DTO.StationDTO( m.mid as mid,s.sid as sid,m.line as line,s.name as name) FROM Metro m INNER JOIN Station s ON m.mid=s.mid")
    List<StationDTO> getallstation();

    @Query("SELECT new com.lostandfound.DTO.StationDTO( m.mid as mid,s.sid as sid,m.line as line,s.name as name,s.code as code) FROM Metro m INNER JOIN Station s ON m.mid=s.mid ")
    List<StationDTO> getAllStations();


}
