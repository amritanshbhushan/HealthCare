package com.example.healthCare.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.healthCare.dto.Appointment;
import com.example.healthCare.repository.AppointRepository;

import jakarta.transaction.Transactional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/appointments")
public class AppointmentController {

	@Autowired
	private AppointRepository appointRepository;
	
	@PostMapping
	public ResponseEntity<Appointment> appointment(@RequestBody Appointment appointment){
		Appointment savedAppoint= appointRepository.save(appointment);
		return  ResponseEntity.status(HttpStatus.CREATED).body(savedAppoint);
	}
	
	@GetMapping
	public ResponseEntity<List<Appointment>> getAllAppointments(@RequestParam Integer userId){
		List<Appointment> appointments = appointRepository.findByUserId(userId);
		return ResponseEntity.ok(appointments);
	}
	
	@GetMapping("/available-times")
	public ResponseEntity<List<Appointment>> getAppointments(@RequestParam String doctor, @RequestParam String date) {
	    List<Appointment> appointments = appointRepository.findByDoctorAndDate(doctor, date);
	    return ResponseEntity.ok(appointments);
	}
	
	@PutMapping("/{id}/reschedule")
	public ResponseEntity<Appointment> rescheduleAppointment(@PathVariable Integer id, @RequestBody Appointment updatedAppointment) {
		Appointment existingAppointment = appointRepository.findById(id);
	    if (existingAppointment != null) {
	        existingAppointment.setDate(updatedAppointment.getDate());
	        existingAppointment.setTime(updatedAppointment.getTime());
	        Appointment savedAppointment = appointRepository.save(existingAppointment);
	        return ResponseEntity.ok(savedAppointment);
	    }
	    
	    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
	}
	
	@DeleteMapping("/{id}/cancel")
	@Transactional
	public ResponseEntity<Void> cancellingAppointment(@PathVariable Integer id) {
	    // Use Optional to retrieve the appointment
	    Appointment existingAppointment = appointRepository.findById(id);
	    
	    // Check if the appointment exists
	    if (existingAppointment!=null) {
	        appointRepository.deleteById(id);
	        return ResponseEntity.noContent().build(); // Return 204 No Content
	    }
	    
	    return ResponseEntity.status(HttpStatus.NOT_FOUND).build(); // Return 404 Not Found
	}
}
