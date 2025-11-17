package com.example.healthCare.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.example.healthCare.dto.Appointment;

import jakarta.transaction.Transactional;

public interface AppointRepository extends JpaRepository<Appointment, Long>, JpaSpecificationExecutor<Appointment>  {

	Appointment save(Appointment appointments);
	
	Appointment findById(Integer id);

	List<Appointment> findByDoctorAndDate(String doctor, String date);
	
	List<Appointment> findByUserId(Integer userId);
	
	@Modifying
    @Transactional
    @Query("DELETE FROM Appointment a WHERE a.id = :id")
    void deleteById(Integer id);
	
	
}
