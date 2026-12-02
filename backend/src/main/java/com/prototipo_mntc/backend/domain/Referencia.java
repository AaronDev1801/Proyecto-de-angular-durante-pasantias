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
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "REFERENCIA")
@Getter
@Setter
@NoArgsConstructor
public class Referencia {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IDREF")
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "IDCON", nullable = false, unique = true)
    private Consulta consulta;

    @Column(name = "FECHA")
    private LocalDate fecha;

    @Column(name = "MOTIVO", length = 2000)
    private String motivo;

    @Column(name = "PLAN_TRATAMIENTO", length = 2000)
    private String planTratamiento;

    @Column(name = "CENTRO_DESTINO", length = 200)
    private String centroDestino;

    @Column(name = "ESTADO", length = 20)
    private String estado;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "IDESP", nullable = false)
    private Especialidad especialidad;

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
