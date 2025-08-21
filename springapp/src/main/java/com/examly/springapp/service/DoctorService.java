package com.examly.springapp.service;

import com.examly.springapp.model.Doctor;
import com.examly.springapp.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    public Doctor createDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor findDoctorByEmail(String email) {
        Doctor doctor = doctorRepository.findByEmail(email);
        return doctor;
    }

    public void deleteDoctor(Long id){
        if(!doctorRepository.existsById(id)){
            throw new RuntimeException("Doctor not found");
        }
        doctorRepository.deleteById(id);
    }
}
