package com.lostandfound.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Station{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private int sid;
    private String name;
    private int mid;
    private String code;


}
