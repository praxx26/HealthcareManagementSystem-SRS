package com.examly.springapp.controller;

import com.examly.springapp.jwt.JWTService;
import com.examly.springapp.model.Patient;
import com.examly.springapp.service.PatientService;
import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
public class PatientController {
    @Autowired
    private JWTService jwtService;
    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @PostMapping("/login/{email}")
    ResponseEntity<?> login(@PathVariable String email,@RequestBody Map map){
        String password = (String) map.get("password");
        try{
            Patient patient = patientService.findByPatient(email);
            if(patient == null){
                return ResponseEntity.notFound().build();
            }
            if(!patient.getPassword().equals(password)){
                return ResponseEntity.badRequest().build();
            }
            String token = jwtService.generateToken2(patient);
            Map<String,String> mp = new HashMap<>();
            mp.put("token", token);
            return ResponseEntity.ok().body(mp);
        }
        catch(Exception e){
            return ResponseEntity.notFound().build();
        }
    }
    @GetMapping("/me/{email}")
    Patient getPatient(@PathVariable String email){
        return patientService.findByEmail(email);
    }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Patient createPatient(@Valid @RequestBody Patient patient) {
        return patientService.createPatient(patient);
    }

    @GetMapping
    public List<Patient> getAllPatients() {
        return patientService.getAllPatients();
    }

}