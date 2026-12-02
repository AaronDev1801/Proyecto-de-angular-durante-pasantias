package com.prototipo_mntc.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.prototipo_mntc.backend.domain.Expediente;

public interface ExpedienteRepository extends JpaRepository<Expediente, Long> {
}
