package com.lostandfound.Controller;

import com.lostandfound.Entity.Uploaddocument;
import com.lostandfound.Repository.UploaddocumentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class UploadController {

    @Autowired
    private UploaddocumentRepo uploaddocumentRepo;

    @PostMapping("/AddDocument")
    public ResponseEntity<?> AddDocument(@RequestBody Uploaddocument obj)
    {
        uploaddocumentRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }
    @GetMapping("/Getdocument/{refcode}")
    public ResponseEntity<?> Getdocument(@PathVariable String refcode)
    {
        var doc=uploaddocumentRepo.getdocument(refcode);
        return new ResponseEntity<>(doc,HttpStatus.OK);
    }

}
