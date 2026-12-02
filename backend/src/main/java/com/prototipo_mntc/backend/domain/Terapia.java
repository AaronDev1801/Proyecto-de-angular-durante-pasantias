package com.prototipo_mntc.backend.domain;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "TERAPIA")
@Getter
@Setter
@NoArgsConstructor
public class Terapia {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IDTERA")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "IDREF", nullable = false)
    private Referencia referencia;

    @Column(name = "NUMERO_SESION", nullable = false)
    private Long numeroSesion;

    @Column(name = "FECHA")
    private LocalDate fecha;

    @Column(name = "TRATAMIENTO", length = 2000)
    private String tratamiento;

    @Column(name = "OBSERVACIONES", length = 2000)
    private String observaciones;

    @Column(name = "PROXIMA_CITA")
    private LocalDate proximaCita;

    @Column(name = "ESTADO_SESION", length = 20)
    private String estadoSesion;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "NUMSAL", nullable = false)
    private PersonalSalud personalSalud;

    @Column(name = "USUARIO_CREACION", length = 50)
    private String usuarioCreacion;

    @Column(name = "FECHA_CREACION")
    private LocalDate fechaCreacion;

    @Column(name = "USUARIO_MODIFICACION", length = 50)
    private String usuarioModificacion;

    @Column(name = "FECHA_MODIFICACION")
    private LocalDate fechaModificacion;
}
