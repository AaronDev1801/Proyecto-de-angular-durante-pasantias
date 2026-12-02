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
@Table(name = "NOTA_EVOLUCION")
@Getter
@Setter
@NoArgsConstructor
public class NotaEvolucion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IDEVO")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "IDTERA", nullable = false)
    private Terapia terapia;

    @Column(name = "FECHA")
    private LocalDate fecha;

    @Column(name = "NOTAS", length = 4000)
    private String notas;

    @Column(name = "SINTOMAS", length = 4000)
    private String sintomas;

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
