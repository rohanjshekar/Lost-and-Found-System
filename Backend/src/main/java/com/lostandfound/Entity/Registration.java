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
public class Registration {


    @Id
    private int regid;
    private String cname;
    private int sid;
    private String foundby;
    private String location;
    private String date;
    private String time;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image1;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image2;
    private String item;
    private String recievedby;
    private String logedby;
    private String filename;
    private String filename1;

    private String refcode;
    private String status;
}
