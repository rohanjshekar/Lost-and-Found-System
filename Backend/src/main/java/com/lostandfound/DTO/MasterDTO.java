package com.lostandfound.DTO;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class MasterDTO {

    private int msid;
    private String name;
    private String master;
    private int sid;
    private String typeofstation;
    private String password;
    private String email;
}
