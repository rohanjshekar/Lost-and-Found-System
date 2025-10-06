package com.lostandfound.Controller;

import com.lostandfound.Entity.Property;
import com.lostandfound.Repository.PropertyRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
public class PropertyController {

    @Autowired
    private PropertyRepo propertyRepo;

    @PostMapping("/AddPropertyRecieved")
    public ResponseEntity<?> AddPropertyRecieved(@RequestBody Property obj)
    {
        propertyRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

}
