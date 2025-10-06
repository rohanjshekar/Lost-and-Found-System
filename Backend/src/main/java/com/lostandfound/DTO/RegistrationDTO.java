package com.lostandfound.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RegistrationDTO {
    private int regid;
    private int sid;
    private String foundby;
    private String location;
    private String date;
    private String time;
    private String image1;
    private String image2;
    private String item;
    private String recievedby;
    private String logedby;
    private String filename;
    private String filename1;

    private String refcode;
    private String name;
    private String cname;
    private  String type;
    private String status;

}
