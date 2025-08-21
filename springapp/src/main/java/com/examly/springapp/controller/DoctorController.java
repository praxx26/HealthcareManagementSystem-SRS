package com.examly.springapp.controller;

import com.examly.springapp.jwt.JWTService;
import com.examly.springapp.model.Doctor;
import com.examly.springapp.service.DoctorService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {
    
    @Autowired
    private JWTService jwtService;
    private final DoctorService doctorService;


    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public Doctor createDoctor( @RequestBody Doctor doctor) {
        return doctorService.createDoctor(doctor);
    }

    @GetMapping
    public List<Doctor> getAllDoctors() {
        return doctorService.getAllDoctors();
    }
    @GetMapping("/me/{email}")
    public Doctor getDoctor(@PathVariable String email){
        
        return doctorService.findDoctorByEmail(email);
    }
    @PostMapping("/login/{email}")
    ResponseEntity<?> login(@PathVariable String email,@RequestBody Map map){
        String password = (String) map.get("password");
        System.out.println(password+" user "+email);
        try{
            Doctor doctor = doctorService.findDoctorByEmail(email);
            if(doctor==null){
                return ResponseEntity.notFound().build();
            }
            if(doctor.getPassword().equals(password)){
                String token = jwtService.generateToken1(doctor);
                Map<String,String> mp = new HashMap<>();
                mp.put("token", token);
                return ResponseEntity.ok().body(mp);
            }
            else{
                return ResponseEntity.badRequest().build();
            }
        }
        catch(Exception e){
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")

    public void deleteDoctor(@PathVariable Long id){
        doctorService.deleteDoctor(id);
    }
}
