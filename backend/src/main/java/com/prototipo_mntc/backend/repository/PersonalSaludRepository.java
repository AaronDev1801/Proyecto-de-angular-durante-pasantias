package com.prototipo_mntc.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.prototipo_mntc.backend.domain.PersonalSalud;

public interface PersonalSaludRepository extends JpaRepository<PersonalSalud, Long> {
}
