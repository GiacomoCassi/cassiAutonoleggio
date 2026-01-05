package com.cassiAutonoleggio.entity;


import com.cassiAutonoleggio.dto.CarDto;
import jakarta.persistence.*;
import lombok.Data;


@Entity
@Data
@Table(name="cars")
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String color;
    private String type;
    private String transmission;
    private String description;
    private String name;
    private Long price;
    private Integer year;

    @Column(columnDefinition = "longblob")
    private byte[] img;

    public CarDto getCarDto(){
        CarDto carDto = new CarDto();

        carDto.setId(id);
        carDto.setName(name);
        carDto.setBrand(brand);
        carDto.setColor(color);
        carDto.setPrice(price);
        carDto.setDescription(description);
        carDto.setType(type);
        carDto.setTransmission(transmission);
        carDto.setYear(year);
        carDto.setReturnedImage(img);

        return carDto;
    }
}
