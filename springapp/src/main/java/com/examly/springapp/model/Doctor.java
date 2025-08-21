package com.examly.springapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

//     @NotBlank
//     @Size(min = 3, max = 50)
//     private String name;

//     @NotBlank
//     private String specialization;

//     @Email
//     @NotBlank
//     private String email;

//     @Pattern(regexp = "\\d{10}", message = "Phone number must be 10 digits")
//     private String phoneNumber;

//     @OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL)
//     @ToString.Exclude
//     @EqualsAndHashCode.Exclude
//     @JsonBackReference(value="doc")
//     private List<Appointment> appointments;
// }
@NotBlank(message = "Name is required")
@Size(min = 3, max = 50, message = "Name must be 3-50 characters")
private String name;

@NotBlank(message = "Specialization is required")
private String specialization;

@NotBlank(message = "Email is required")
@Email(message = "Invalid email format")
private String email;

@NotBlank(message = "Phone number is required")
@Pattern(regexp = "\\d{10}", message = "Phone number must be 10 digits")
private String phoneNumber;

private String password;
@OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL)
@ToString.Exclude
@EqualsAndHashCode.Exclude
private List<Appointment> appointments;
public void setId(Long id) {
    this.id = id;
}

public void setName(String name) {
    this.name = name;
}

public void setSpecialization(String specialization) {
    this.specialization = specialization;
}

public void setEmail(String email) {
    this.email = email;
}

public void setPhoneNumber(String phoneNumber) {
    this.phoneNumber = phoneNumber;
}

public void setAppointments(List<Appointment> appointments) {
    this.appointments = appointments;
}
}