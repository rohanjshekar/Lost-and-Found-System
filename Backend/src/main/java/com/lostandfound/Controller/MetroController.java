package com.lostandfound.Controller;

import com.lostandfound.Entity.Metro;
import com.lostandfound.Repository.MetroRepo;
import jakarta.persistence.GeneratedValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class MetroController {

    @Autowired
    private MetroRepo metroRepo;

    @PostMapping("/AddMetroLine")
    public ResponseEntity<?> AddMetroLine(@RequestBody Metro obj)
    {
        obj.setType("Metro");
        metroRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/GetMetro")
    public ResponseEntity<?> GetMetro()
    {
        var metro=metroRepo.findAll();
        return new ResponseEntity<>(metro,HttpStatus.OK);
    }

    @GetMapping("/GetMetroType")
    public ResponseEntity<?> GetMetroType()
    {
        var type=metroRepo.getMetroByType();
        return new ResponseEntity<>(type,HttpStatus.OK);
    }

    @GetMapping("/GetType/{type}")
    public ResponseEntity<?> GetType(@PathVariable String type)
    {
        var types=metroRepo.Gettype(type);
        return new ResponseEntity<>(types,HttpStatus.OK);
    }

    @PutMapping("/Updatemetro")
    public ResponseEntity<?> Updatemetro(@RequestBody Metro obj)
    {
        var update=metroRepo.findById(obj.getMid()).orElseThrow(()->new RuntimeException("Not Found"));
        update.setLine(obj.getLine());
        update.setType(obj.getType());
        update.setImage(obj.getImage());
        update.setFilename(obj.getFilename());
        metroRepo.save(update);
        return new ResponseEntity<>("Update Successfully",HttpStatus.OK);
    }


    @DeleteMapping("/DeleteMetro/{id}")
    public ResponseEntity<?> DeleteMetro(@PathVariable Integer id)
    {
        var delete=metroRepo.findById(id).orElseThrow(()->new RuntimeException("Not Found"));
        metroRepo.delete(delete);
        return new ResponseEntity<>("Deleted Successfully",HttpStatus.OK);
    }
}
