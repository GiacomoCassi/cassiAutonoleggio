package com.cassiAutonoleggio.services.customer;

import com.cassiAutonoleggio.dto.BookACarDto;
import com.cassiAutonoleggio.dto.CarDto;

import java.util.List;

public interface CustomerService {

    List<CarDto> getAllCars();


    boolean bookACar(BookACarDto bookACarDto);

    CarDto getCarById(Long carId);

    List<BookACarDto> getBookingsByUserId(Long userId);
}
