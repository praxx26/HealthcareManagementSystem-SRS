package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Builder
public class  Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JsonIgnore
    @JoinColumn(name = "patient_id")
    private Patient patient;
    private String pname;
    @ManyToOne(optional = false)
    @JsonIgnore
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    // @Future(message = "Appointment date must be in the future")
    // @NotNull(message = "Appointment date is required")
    private LocalDate appointmentDate;

    // @NotNull(message = "Appointment time is required")
    private LocalTime appointmentTime;

    // @NotBlank(message = "Reason is required")
    // @Size(min = 10, max = 200, message = "Reason must be between 10 and 200 characters")
    private String reason;

    @Enumerated(EnumType.STRING)
    private AppointmentStatus status = AppointmentStatus.REQUESTED;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }
}