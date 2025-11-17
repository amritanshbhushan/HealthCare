package com.example.healthCare.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.example.healthCare.dto.User;

@Repository("UserRepository")
public interface UserRepository extends JpaRepository<User, Long>,JpaSpecificationExecutor<User> {
    
	boolean existsByEmail(String email);
	
    Optional<User> findByEmailAndRole(String email, String role);
    
    User save(User user);
    
    Optional<User> findByUserId(int id);


}
