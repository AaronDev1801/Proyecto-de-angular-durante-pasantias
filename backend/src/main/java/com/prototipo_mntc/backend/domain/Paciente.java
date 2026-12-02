package com.prototipo_mntc.backend.domain;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "PACIENTE")
@Getter
@Setter
@NoArgsConstructor
public class Paciente {
    @Id
    @Column(name = "CEDULA", length = 20)
    private String cedula;

    @Column(name = "NOMBRES", nullable = false, length = 100)
    private String nombres;

    @Column(name = "APELLIDOS", nullable = false, length = 100)
    private String apellidos;

    @Column(name = "SEXO", length = 1)
    private String sexo;

    @Column(name = "NACION", length = 50)
    private String nacion;

    @Column(name = "FECHA_NACIMIENTO")
    private LocalDate fechaNacimiento;

    @Column(name = "DIRECCION", length = 250)
    private String direccion;

    @Column(name = "TELEFONO", length = 20)
    private String telefono;
}
