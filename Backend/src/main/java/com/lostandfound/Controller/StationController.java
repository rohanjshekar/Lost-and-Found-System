package com.lostandfound.Controller;

import com.lostandfound.Entity.Station;
import com.lostandfound.Repository.StationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class StationController {

    @Autowired
    private StationRepo stationRepo;

    @PostMapping("/AddStation")
    public ResponseEntity<?> AddStation(@RequestBody Station obj)
    {
        stationRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/Getstation/{id}")
    public ResponseEntity<?> Getstation(@PathVariable Integer id)
    {
        var st=stationRepo.getstation(id);
        return new ResponseEntity<>(st,HttpStatus.OK);
    }

    @GetMapping("/getAllStations")
    public ResponseEntity<?> getAllStations()
    {
        return new ResponseEntity<>(stationRepo.getAllStations(),HttpStatus.OK);
    }
    @GetMapping("/GetAllstation")
    public ResponseEntity<?> GetAllstation()
    {
        var station=stationRepo.getallstation();
        return new ResponseEntity<>(station,HttpStatus.OK);
    }

    @GetMapping("GetStationId/{id}")
    public ResponseEntity<?> GetStationId(@PathVariable Integer id)
    {
        var station=stationRepo.getstationbyid(id);
        return new ResponseEntity<>(station,HttpStatus.OK);
    }

    @GetMapping("Getstationid/{id}")
    public ResponseEntity<?> Getstationid(@PathVariable Integer id)
    {
        var sid=stationRepo.getstationid(id);
        return new ResponseEntity<>(sid,HttpStatus.OK);
    }

    @PutMapping("/UpdateStation")
    public ResponseEntity<?> UpdateStation(@RequestBody Station obj)
    {
        var station=stationRepo.findById(obj.getSid()).orElseThrow(()->new RuntimeException("Not Found"));
        station.setName(obj.getName());
        station.setMid(obj.getMid());
        stationRepo.save(station);
        return new ResponseEntity<>("Updated Successfully",HttpStatus.OK);
    }

    @DeleteMapping("/DeleteStation/{id}")
    public ResponseEntity<?> DeleteStation(@PathVariable Integer id)
    {
        var station=stationRepo.findById(id).orElseThrow(()->new RuntimeException("Not Found"));
        stationRepo.delete(station);
        return new ResponseEntity<>("Deleted Successfully",HttpStatus.OK);
    }
}
