package com.cassiAutonoleggio.dto;

import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;


@Data
public class CarDto {

    private Long id;

    private String brand;
    private String color;
    private String type;
    private String transmission;
    private String description;
    private String name;
    private Long price;

    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
    private Integer year;
    private MultipartFile img;

    private byte[] returnedImage;


}
