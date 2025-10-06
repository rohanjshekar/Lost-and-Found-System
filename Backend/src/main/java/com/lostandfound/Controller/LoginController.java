package com.lostandfound.Controller;

import com.lostandfound.DTO.LoginDTO;
import com.lostandfound.Repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
public class LoginController {

    @Autowired
    private AdminRepo adminRepo;

    @Autowired
    private MasterRepo masterRepo;

    @Autowired
    private TeamRepo teamRepo;


    @Autowired
    private UserRepo userRepo;

    @PostMapping("/LoginVerify")
    public ResponseEntity<?> LoginVerify(@RequestBody LoginDTO obj)
    {
        if(obj.getUserType().equals("Admin"))
        {
            var user=adminRepo.findByEmail(obj.getEmail()).orElseThrow(()->new RuntimeException("Admin Not Found"));
            if(user.getPassword().equals(obj.getPassword()))
            {
                return new ResponseEntity<>("Success", HttpStatus.OK);
            }
            else
            {
                throw new RuntimeException("Invalid Password");
            }
        }
        else if(obj.getUserType().equalsIgnoreCase("Station Master"))
        {
            var user=masterRepo.findByEmail(obj.getEmail()).orElseThrow(()->new RuntimeException("Station not Found"));
            if(user.getPassword().equals(obj.getPassword()))
            {
                return new ResponseEntity<>("Success", HttpStatus.OK);
            }
            else
            {
                throw new RuntimeException("Invalid Password");
            }
        }
        else if(obj.getUserType().equalsIgnoreCase("Property Team"))
        {
            var user=teamRepo.findByEmail(obj.getEmail()).orElseThrow(()->new RuntimeException("Team not found"));
            if(user.getPassword().equals(obj.getPassword()))
            {
                return new ResponseEntity<>("Success", HttpStatus.OK);
            }
            else
            {
                throw new RuntimeException("Invalid Password");
            }
        }
        else {
            var user=userRepo.findByEmail(obj.getEmail()).orElseThrow(()->new RuntimeException("User not found"));
            if(user.getPassword().equals(obj.getPassword()))
            {
                return new ResponseEntity<>("Success", HttpStatus.OK);
            }
            else
            {
                throw new RuntimeException("Invalid Password");
            }
        }
    }
}
