package com.cassiAutonoleggio.services.customer;

import com.cassiAutonoleggio.dto.BookACarDto;
import com.cassiAutonoleggio.dto.CarDto;
import com.cassiAutonoleggio.entity.BookACar;
import com.cassiAutonoleggio.entity.Car;
import com.cassiAutonoleggio.entity.User;
import com.cassiAutonoleggio.enums.BookCarStatus;
import com.cassiAutonoleggio.repository.BookACarRepository;
import com.cassiAutonoleggio.repository.CarRepository;
import com.cassiAutonoleggio.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService{

    private final CarRepository carRepository;

    private final UserRepository userRepository;

    private final BookACarRepository bookACarRepository;

    @Override
    public List<CarDto> getAllCars() {
        return carRepository.findAll().stream().map(Car::getCarDto).collect(Collectors.toList());
    }


    @Override
    public boolean bookACar(BookACarDto bookACarDto) {
        Optional<Car> optionalCar = carRepository.findById(bookACarDto.getCarId());

        Optional<User> optionalUser = userRepository.findById(bookACarDto.getUserId());

        if(optionalCar.isPresent() && optionalUser.isPresent()){
            Car existingcCar = optionalCar.get();
            BookACar bookACar = new BookACar();
            bookACar.setUser(optionalUser.get());
            bookACar.setCar(existingcCar);
            bookACar.setBookCarStatus(BookCarStatus.PENDING);
            long diffInMilliSeconds = bookACarDto.getToDate().getTime() - bookACarDto.getFromDate().getTime();
            long days = TimeUnit.MILLISECONDS.toDays(diffInMilliSeconds);

            bookACar.setDays(days + 1);
            bookACar.setPrice(existingcCar.getPrice() * days);
            bookACar.setToDate(bookACarDto.getToDate());
            bookACar.setFromDate(bookACarDto.getFromDate());

            bookACarRepository.save(bookACar);

            return  true;

        }
        return false;
    }

    @Override
    public CarDto getCarById(Long carId) {

        Optional<Car> optionalCar = carRepository.findById(carId);
        return optionalCar.map(Car::getCarDto).orElse(null);
    }

    @Override
    public List<BookACarDto> getBookingsByUserId(Long userId) {

        return bookACarRepository.findAllByUserId(userId).stream().map(BookACar::getBookACarDto).collect(Collectors.toList());
    }
}
