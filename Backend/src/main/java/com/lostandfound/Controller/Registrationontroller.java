package com.lostandfound.Controller;

import com.lostandfound.Entity.Registration;
import com.lostandfound.Repository.RegistrationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
public class Registrationontroller {

    @Autowired
    private RegistrationRepo registrationRepo;

    @PostMapping("/AddRegistration")
    public ResponseEntity<?> AddRegistration(@RequestBody Registration obj)
    {
        registrationRepo.save(obj);
        return new ResponseEntity<>("Added Sucessfully", HttpStatus.OK);
    }

    @GetMapping("/GetRegistration/{id}")
    public ResponseEntity<?> GetRegistration(@PathVariable Integer id)
    {
        var reg=registrationRepo.getregbyid(id);
        return new ResponseEntity<>(reg,HttpStatus.OK);
    }

    @PutMapping("UpdateRegbyId/{regid}")
    public ResponseEntity<?> UpdateRegbyId(@PathVariable Integer regid, @RequestBody Registration obj) {

        Optional<Registration> existing = registrationRepo.findById(regid);

        if (existing.isPresent()) {
            Registration registration = existing.get();
            registration.setFoundby(obj.getFoundby());
            registration.setLocation(obj.getLocation());
            registration.setItem(obj.getItem());
            registration.setImage1(obj.getImage1());
            registration.setFilename(obj.getFilename());
            registration.setImage2(obj.getImage2());
            registration.setFilename1(obj.getFilename1());
            registration.setRecievedby(obj.getRecievedby());
            registrationRepo.save(registration);

            return new ResponseEntity<>("Updated Successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }
    }


    @GetMapping("/GetFound/{item}/{date}/{refcode}")
    public ResponseEntity<?> GetFound(@PathVariable String item,@PathVariable String date,@PathVariable String refcode)
    {
        var items=registrationRepo.getFound(item,date,refcode);
        return new ResponseEntity<>(items,HttpStatus.OK);

    }

    @GetMapping("/GetAllReg")
    public ResponseEntity<?> GetAllReg()
    {
        var reg=registrationRepo.getallFound();
        return new ResponseEntity<>(reg,HttpStatus.OK);
    }

    @PutMapping("Updatereg/{id}")
    public ResponseEntity<?> Updatereg(@PathVariable Integer id,@RequestBody Registration obj)
    {
    var update=registrationRepo.findById(id).orElseThrow(()->new RuntimeException("Not Found"));

    update.setCname(obj.getCname());
    update.setRecievedby(obj.getRecievedby());
    update.setStatus(obj.getStatus());
    registrationRepo.save(update);
    return new ResponseEntity<>("Update Successfully",HttpStatus.OK);
    }

    @GetMapping("/GetRegbyRefcode/{refcode}")
    public ResponseEntity<?> GetRegbyRefcode(@PathVariable String refcode)
    {
        var ref=registrationRepo.getregbyrefcode(refcode);
        return new ResponseEntity<>(ref,HttpStatus.OK);
    }

    @GetMapping("/GetRegistrationbysid/{id}")
    public ResponseEntity<?> GetRegistrationbysid(@PathVariable String id)
    {
        var reg=registrationRepo.getRegBySid(id);
        return new ResponseEntity<>(reg,HttpStatus.OK);
    }

    @GetMapping("/AllRegstration")
    public ResponseEntity<?> AllRegstration()
    {
        var reg=registrationRepo.findAll();
        return new ResponseEntity<>(reg,HttpStatus.OK);
    }

}
