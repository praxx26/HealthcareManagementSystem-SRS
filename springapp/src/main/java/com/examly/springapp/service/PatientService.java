package com.examly.springapp.service;

import com.examly.springapp.model.Patient;
import com.examly.springapp.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    public Patient createPatient(Patient patient) {
        // Optional: Add checks for duplicate email or phone number
        if (patientRepository.existsByEmail(patient.getEmail())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email already exists");
        }
        if (patientRepository.existsByPhoneNumber(patient.getPhoneNumber())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Phone number already exists");
        }
        return patientRepository.save(patient);
    }
    public Patient findByPatient(String email){
        Patient patient = patientRepository.findByEmail(email);
        return patient;
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }
    public Patient findByEmail(String email) {
        return patientRepository.findByEmail(email);
    }
}