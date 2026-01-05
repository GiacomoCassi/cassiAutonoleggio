package com.cassiAutonoleggio.services.auth;

import com.cassiAutonoleggio.dto.LoginRequest;
import com.cassiAutonoleggio.dto.SignupRequest;
import com.cassiAutonoleggio.dto.UserDto;

public interface AuthService {

    UserDto createCustomer(SignupRequest signupRequest);

    UserDto loginCustomer(LoginRequest loginRequest);

    boolean hasCustomerWithEmail(String email);
}
