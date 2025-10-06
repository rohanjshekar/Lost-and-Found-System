package com.lostandfound.Controller;

import com.lostandfound.DTO.MailSender;
import com.lostandfound.Entity.Master;
import com.lostandfound.Repository.MasterRepo;
import com.lostandfound.Service.MailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@CrossOrigin("*")
public class MasterController {

    @Autowired
    private MasterRepo masterRepo;

    @Autowired
    private MailService mailService;


    @PostMapping("/AddMaster")
    public ResponseEntity<?> AddMaster(@RequestBody Master obj)
    {
        if(masterRepo.existsByEmail(obj.getEmail())){
        throw new RuntimeException("Email Already exists");
    }
        if(masterRepo.existsBySid(obj.getSid())){
        throw new RuntimeException("This Station Already have Station Master ");
    }
        Random rnd = new Random();
        int password = rnd.nextInt(1000,9999);
        obj.setPassword(String.valueOf(password));
        masterRepo.save(obj);
        MailSender data = new MailSender();
        data.setSubject("Your Login Credentials");
        data.setMsg("Your User ID :" + obj.getEmail() + ", Password : " + obj.getPassword() );
        data.setRecipient(obj.getEmail());
        mailService.sendMail(data);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("GetMaster/{email}")
    public  ResponseEntity<?> GetMaster(@PathVariable String email)
    {
        var master=masterRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not Found"));
        return new ResponseEntity<>(master,HttpStatus.OK);

    }


    @GetMapping("GetMatserbyID/{id}")
    public ResponseEntity<?> GetMasterbyid (@PathVariable String id)
    {
        var msid=masterRepo.getmaster(id);
        return new ResponseEntity<>(msid,HttpStatus.OK);
    }

    @GetMapping("/GetMasters")
    public ResponseEntity<?> GetMaster()
    {
        var master=masterRepo.getAllMasters();
        return new ResponseEntity<>(master,HttpStatus.OK);
    }

    @PutMapping("/editmaster")
    public ResponseEntity<?> editMaster(@RequestBody Master obj)
    {
        var update=masterRepo.findById(obj.getMsid()).orElseThrow(()->new RuntimeException("Not Found"));
        update.setMaster(obj.getMaster());
        update.setSid(obj.getSid());
        update.setPassword(obj.getPassword());
        update.setTypeofstation(obj.getTypeofstation());
        masterRepo.save(update);
        return new ResponseEntity<>("Update Successfully",HttpStatus.OK);
    }

    @DeleteMapping("DeleteMaster/{id}")
    public ResponseEntity<?> DeleteMaster(@PathVariable Integer id)
    {
        var masterdelete=masterRepo.findById(id).orElseThrow(()->new RuntimeException("Not Found"));
        masterRepo.delete(masterdelete);
        return new ResponseEntity<>("Deleted Successfully",HttpStatus.OK);
    }

}
