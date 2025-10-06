package com.lostandfound.Controller;


import com.lostandfound.Entity.PostLost;
import com.lostandfound.Repository.PostLostRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")

public class PostLostController {

    @Autowired
    private PostLostRepo postLostRepo;

    @PostMapping("/PostComplaint")
    public ResponseEntity<?> postComplaint(@RequestBody PostLost obj){
        postLostRepo.save(obj);
        return new ResponseEntity<>("Complaint posted successfully", HttpStatus.OK);
    }

    @GetMapping("/GetComplaints")
    public ResponseEntity<?> getComplaints(){
        var data = postLostRepo.findAll();
        return new ResponseEntity<>(data, HttpStatus.OK);

    }

    @PutMapping("/UpdateComplaint/{complaintId}")
    public ResponseEntity<?> updateComplaintStatus(@PathVariable Integer complaintId, @RequestBody String status) {
        var complaint = postLostRepo.findById(complaintId).orElseThrow(()->new RuntimeException("Data not found"));
        complaint.setStatus(status);
        postLostRepo.save(complaint);
        return new ResponseEntity<>("Complaint status updated successfully", HttpStatus.OK);
    }
 }
