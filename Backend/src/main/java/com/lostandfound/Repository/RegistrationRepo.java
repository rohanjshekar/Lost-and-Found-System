package com.lostandfound.Repository;

import com.lostandfound.DTO.RegistrationDTO;
import com.lostandfound.Entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface RegistrationRepo extends JpaRepository<Registration,Integer> {

    @Query(value = "SELECT * FROM Registration WHERE sid=:id", nativeQuery = true)
    List<Registration> getregbyid(@Param("id") Integer sid);


//    @Query("SELECT new com.lostandfound.DTO.RegistrationDTO(r.date as date, r.image1 as image1, r.item as item, r.refcode as refcode, s.name as name,m.type as type) FROM Registration r INNER JOIN Station s ON s.sid=r.sid INNER JOIN Metro m ON m.mid=s.mid  WHERE r.item LIKE %:item% OR r.date LIKE %:date%")
//    List<RegistrationDTO> getFound(@Param("item") String item, @Param("date") String date);

    @Query("SELECT new com.lostandfound.DTO.RegistrationDTO(r.date as date, r.image1 as image1, r.item as item, r.refcode as refcode, s.name as name, m.type as type,r.cname as cname,r.status as status) FROM Registration r INNER JOIN Station s ON s.sid = r.sid INNER JOIN Metro m ON m.mid = s.mid WHERE r.item LIKE %:item% OR r.date LIKE %:date% OR r.refcode LIKE %:refcode%")
    List<RegistrationDTO> getFound(@Param("item") String item, @Param("date") String date,@Param("refcode") String refcode);

    @Query("SELECT new com.lostandfound.DTO.RegistrationDTO(r.regid as regid,r.date as date, r.image1 as image1, r.item as item, r.refcode as refcode, s.name as name, m.type as type,r.cname as cname,r.status as status) FROM Registration r INNER JOIN Station s ON s.sid = r.sid INNER JOIN Metro m ON m.mid = s.mid")
    List<RegistrationDTO> getallFound();

    boolean existsById(Integer regid);

    @Query("SELECT new com.lostandfound.DTO.RegistrationDTO(r.date as date, r.image1 as image1, r.item as item, r.refcode as refcode, s.name as name, m.type as type,r.cname as cname,r.status as status) FROM Registration r INNER JOIN Station s ON s.sid = r.sid INNER JOIN Metro m ON m.mid = s.mid WHERE r.refcode=:refcode")
    List<RegistrationDTO> getregbyrefcode(@Param("refcode") String refcode);

    @Query(value = "SELECT * FROM registration WHERE sid=:id",nativeQuery = true)
    List<Registration> getRegBySid(@Param("id") String sid);

}
