package com.lostandfound.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Uploaddocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private int uid;
    private String refcode;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String document;
    private String filename;
}
