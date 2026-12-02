package com.prototipo_mntc.backend.domain;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "EXPEDIENTE")
@Getter
@Setter
@NoArgsConstructor
public class Expediente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "NUMEXP")
    private Long numExp;

    @OneToOne
    @JoinColumn(name = "CEDULA", nullable = false, unique = true)
    private Paciente paciente;

    @Column(name = "ESTADO", length = 20)
    private String estado;

    @Column(name = "FECHA_APERTURA")
    private LocalDate fechaApertura;
}
