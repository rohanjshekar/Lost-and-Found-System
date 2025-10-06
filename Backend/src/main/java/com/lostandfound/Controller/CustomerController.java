package com.lostandfound.Controller;

import com.lostandfound.Entity.Customerrecv;
import com.lostandfound.Repository.CustomerrecvRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
public class CustomerController {

    @Autowired
    private CustomerrecvRepo  customerrecvRepo;

    @PostMapping("/AddCustomerRecv")
    public ResponseEntity<?> AddCustomerRecv(@RequestBody Customerrecv obj)
    {
        customerrecvRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }
}
