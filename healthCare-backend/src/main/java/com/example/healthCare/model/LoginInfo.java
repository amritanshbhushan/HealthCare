package com.example.healthCare.model;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.healthCare.dto.User;
import com.example.healthCare.repository.UserRepository;
import org.springframework.stereotype.Component;

@Component
public class LoginInfo {
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    public User login(String email, String password, String role) {
        Optional<User> userOptional = userRepository.findByEmailAndRole(email, role);
        if (userOptional.isPresent()) {
            User userInfo = userOptional.get();
            if (passwordEncoder.matches(password, userInfo.getPassword())) {
                return userInfo;
            }
        }
        return null;
    }
}