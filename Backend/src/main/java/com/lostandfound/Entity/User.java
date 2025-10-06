package com.lostandfound.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class User {
@Id
@GeneratedValue( strategy = GenerationType.IDENTITY)
    private int uid;
    private String username;
    private String email;
    private String mobile;
    private String password;

    @Column (columnDefinition = "LONGTEXT")
    private String document;
    private String address;
}
