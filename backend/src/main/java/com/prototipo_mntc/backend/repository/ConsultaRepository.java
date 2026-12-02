package com.prototipo_mntc.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.prototipo_mntc.backend.domain.Consulta;

public interface ConsultaRepository extends JpaRepository<Consulta, Long> {
}
