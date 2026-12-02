package com.prototipo_mntc.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.prototipo_mntc.backend.domain.Paciente;

public interface PacienteRepository extends JpaRepository<Paciente, String> {
}
