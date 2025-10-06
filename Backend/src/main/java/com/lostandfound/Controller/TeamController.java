package com.lostandfound.Controller;

import com.lostandfound.DTO.MailSender;
import com.lostandfound.Entity.Team;
import com.lostandfound.Repository.TeamRepo;
import com.lostandfound.Service.MailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@CrossOrigin("*")
public class TeamController {

    @Autowired
    private TeamRepo teamRepo;

    @Autowired
    private MailService mailService;

    @PostMapping("/AddTeam")
    public ResponseEntity<?> AddTeam(@RequestBody Team obj)
    {
        if(teamRepo.existsByEmail(obj.getEmail())) {
            throw new RuntimeException("Email Already exists");
        }
        if(teamRepo.existsByTid(obj.getTid())) {
            throw new RuntimeException("User ID already exists");
        }
        Random rnd = new Random();
        int password = rnd.nextInt(1000,9999);
        obj.setPassword(String.valueOf(password));
        teamRepo.save(obj);
        MailSender data = new MailSender();
        data.setSubject("Your Login Credentials");
        data.setMsg("Your User ID :" + obj.getEmail() + ", Password : " + obj.getPassword() );
        data.setRecipient(obj.getEmail());
        mailService.sendMail(data);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("GetTeam/{id}")
    public ResponseEntity<?> GetTeam(@PathVariable Integer id)
    {
        var team=teamRepo.getteam(id);
        return new ResponseEntity<>(team,HttpStatus.OK);
    }

    @GetMapping("/GetTeamAll")
    public ResponseEntity<?> GetTeamall()
    {
        var teams=teamRepo.findAll();
        return new ResponseEntity<>(teams,HttpStatus.OK);
    }

    @PutMapping("/UpdateTeam")
    public ResponseEntity<?> UpdateTeam(@RequestBody Team obj)
    {
        var teamupdate=teamRepo.findById(obj.getTid()).orElseThrow(()->new RuntimeException("Not Found"));
        teamupdate.setAddress(obj.getAddress());
        teamupdate.setName(obj.getName());
        teamupdate.setMobile(obj.getMobile());
        teamupdate.setPassword(obj.getPassword());
        teamRepo.save(teamupdate);
        return new ResponseEntity<>("Updated Successfully",HttpStatus.OK);
    }

    @DeleteMapping("DeleteTeam/{id}")
    public ResponseEntity<?> DeleteTeam(@PathVariable Integer id)
    {
        var deleteteam=teamRepo.findById(id).orElseThrow(()->new RuntimeException("ot Found"));
        teamRepo.delete(deleteteam);
        return new ResponseEntity<>("Deleted Successfully",HttpStatus.OK);
    }

}
