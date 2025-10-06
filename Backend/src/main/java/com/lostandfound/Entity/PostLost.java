package com.lostandfound.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.bind.annotation.PostMapping;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class PostLost {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private int id;
    private String description;
    private String email;
    private String date;
    private String station;

    @Column(columnDefinition = "LONGTEXT")
    private String image;
    private String status;
}
