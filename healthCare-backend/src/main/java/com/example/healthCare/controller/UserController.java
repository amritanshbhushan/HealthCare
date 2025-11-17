package com.example.healthCare.controller;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.healthCare.dto.LoginRequest;
import com.example.healthCare.dto.PasswordRequest;
import com.example.healthCare.dto.User;
import com.example.healthCare.model.LoginInfo;
import com.example.healthCare.repository.UserRepository;
import com.example.healthCare.service.EmailService;

import jakarta.mail.MessagingException;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/user")
public class UserController {
	@Autowired
	private UserRepository userRepository;
	
	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private LoginInfo loginInfo;
	
	@Autowired
	private EmailService emailService;
	
	@PostMapping
	public ResponseEntity<User> createUser(@RequestBody User userInfo){
		if(userRepository.existsByEmail(userInfo.getEmail())) {
			return ResponseEntity.status(HttpStatus.CONFLICT).body(null);
		}
		userInfo.setPassword(passwordEncoder.encode(userInfo.getPassword()));
		User savedInfo = userRepository.save(userInfo);
		return  ResponseEntity.status(HttpStatus.CREATED).body(savedInfo );
	}
	
	@PostMapping("/login")
	public ResponseEntity<User> login(@RequestBody LoginRequest loginRequest) throws MessagingException, javax.mail.MessagingException{
		User userIn = loginInfo.login(loginRequest.getEmail(), loginRequest.getPassword(),loginRequest.getRole());
		if (userIn != null) {
//			try {
//				emailService.sendEmail("donotreplyhealth44@gmail.com", userIn.getEmail(), "Test Email", "templates/otp-template.html"); 
//	        } catch (javax.mail.MessagingException | IOException e) {
//	            e.printStackTrace();
//	        }
	        return ResponseEntity.status(HttpStatus.CREATED).body(userIn );
	    } else {
	        return ResponseEntity.status(HttpStatus.CONFLICT).body(null);
	    }
	}
	
	
	@PutMapping("/updateUsers")
	public ResponseEntity<User> updateDetails(@RequestBody User user){
		 Optional<User> userDetails = userRepository.findByUserId(user.getUserId());
		if(userDetails.isPresent()) {
			User userInfo = userDetails.get();
			userInfo.setEmail(user.getEmail());
			userInfo.setMobileNumber(user.getMobileNumber());
			User updateInfo= userRepository.save(userInfo);
	        return ResponseEntity.status(HttpStatus.CREATED).body(updateInfo );
		}
        return ResponseEntity.status(HttpStatus.CONFLICT).body(null);

	}
	
	@PutMapping("/updatePassword/{userId}")
	public ResponseEntity<User> updatePassword(@RequestBody PasswordRequest password, @PathVariable Integer userId){
		 Optional<User> userDetails = userRepository.findByUserId(userId);
		if(userDetails.isPresent()) {
			User userInfo = userDetails.get();
			if(userInfo.getPassword().equals(password.getPreviousPassword())) {
				userInfo.setPassword(passwordEncoder.encode(password.getNewPassword()));
				userInfo.setConfirmPassword(password.getConfirmPassword());
				User updateInfo= userRepository.save(userInfo);				
				return ResponseEntity.status(HttpStatus.CREATED).body(updateInfo );
			}
			return ResponseEntity.status(HttpStatus.CONFLICT).body(null);			
		}
        return ResponseEntity.status(HttpStatus.CONFLICT).body(null);

	}
	
	@GetMapping("/all")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

}
