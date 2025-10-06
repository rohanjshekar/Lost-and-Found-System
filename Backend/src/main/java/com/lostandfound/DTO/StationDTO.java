package com.lostandfound.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class StationDTO {
    private int sid;
    private String name;
    private String line;
    private int mid;
    private String typeofstation;
    private String code;
}
