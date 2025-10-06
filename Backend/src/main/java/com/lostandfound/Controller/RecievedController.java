package com.lostandfound.Controller;

import com.lostandfound.Entity.Stationrecived;
import com.lostandfound.Repository.StationrecievedRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
public class RecievedController {

    @Autowired
    private StationrecievedRepo stationrecievedRepo;

    @PostMapping("/AddStationRecv")
    public ResponseEntity<?> AddStationRecv(@RequestBody Stationrecived obj)
    {
        stationrecievedRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }
}
