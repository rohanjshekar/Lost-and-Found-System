package com.lostandfound.Controller;

import com.lostandfound.Entity.User;
import com.lostandfound.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")


public class UserController {

    @Autowired
    public UserRepo userRepo;

    @PostMapping("/UserRegistration")
    public ResponseEntity<?> userReg(@RequestBody User obj){
        userRepo.save(obj);
        return new ResponseEntity<>("Registration successfully", HttpStatus.OK);
    }

    @GetMapping("/GetUser")
    public ResponseEntity<?> getUser(){
        return new ResponseEntity<>(userRepo.findAll(), HttpStatus.OK);
    }
}

