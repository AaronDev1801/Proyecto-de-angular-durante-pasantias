package com.prototipo_mntc.backend;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.Rollback;
import org.springframework.transaction.annotation.Transactional;

import com.prototipo_mntc.backend.domain.Admision;
import com.prototipo_mntc.backend.domain.Consulta;
import com.prototipo_mntc.backend.domain.Expediente;
import com.prototipo_mntc.backend.domain.Especialidad;
import com.prototipo_mntc.backend.domain.NotaEvolucion;
import com.prototipo_mntc.backend.domain.Paciente;
import com.prototipo_mntc.backend.domain.PersonalSalud;
import com.prototipo_mntc.backend.domain.Referencia;
import com.prototipo_mntc.backend.domain.Terapia;
import com.prototipo_mntc.backend.repository.AdmisionRepository;
import com.prototipo_mntc.backend.repository.ConsultaRepository;
import com.prototipo_mntc.backend.repository.ExpedienteRepository;
import com.prototipo_mntc.backend.repository.EspecialidadRepository;
import com.prototipo_mntc.backend.repository.NotaEvolucionRepository;
import com.prototipo_mntc.backend.repository.PacienteRepository;
import com.prototipo_mntc.backend.repository.PersonalSaludRepository;
import com.prototipo_mntc.backend.repository.ReferenciaRepository;
import com.prototipo_mntc.backend.repository.TerapiaRepository;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
class BackendApplicationTests {
	@PersistenceContext
	private EntityManager entityManager;

	@Autowired
	private PacienteRepository pacienteRepository;

	@Autowired
	private ExpedienteRepository expedienteRepository;

	@Autowired
	private PersonalSaludRepository personalSaludRepository;

	@Autowired
	private AdmisionRepository admisionRepository;

	@Autowired
	private ConsultaRepository consultaRepository;

	@Autowired
	private EspecialidadRepository especialidadRepository;

	@Autowired
	private ReferenciaRepository referenciaRepository;

	@Autowired
	private TerapiaRepository terapiaRepository;

	@Autowired
	private NotaEvolucionRepository notaEvolucionRepository;

	@Test
	void clinicalTablesAreReadable() {
		assertAll(
				() -> assertDoesNotThrow(() -> pacienteRepository.count(), "PACIENTE"),
				() -> assertDoesNotThrow(() -> expedienteRepository.count(), "EXPEDIENTE"),
				() -> assertDoesNotThrow(() -> personalSaludRepository.count(), "PERSONAL_SALUD"),
				() -> assertDoesNotThrow(() -> admisionRepository.count(), "ADMISION"),
				() -> assertDoesNotThrow(() -> consultaRepository.count(), "CONSULTA"),
				() -> assertDoesNotThrow(() -> especialidadRepository.count(), "ESPECIALIDAD"),
				() -> assertDoesNotThrow(() -> referenciaRepository.count(), "REFERENCIA"),
				() -> assertDoesNotThrow(() -> terapiaRepository.count(), "TERAPIA"),
				() -> assertDoesNotThrow(() -> notaEvolucionRepository.count(), "NOTA_EVOLUCION"));
	}

	@Test
	@Transactional
	@Rollback
	void clinicalWorkflowCanBePersistedAndReadBack() {
		String suffix = UUID.randomUUID().toString().replace("-", "").substring(0, 12);
		LocalDate today = LocalDate.now();

		Especialidad especialidad = new Especialidad();
		especialidad.setNombre("TEST-" + suffix);
		Long especialidadId = especialidadRepository.saveAndFlush(especialidad).getId();

		PersonalSalud personalSalud = new PersonalSalud();
		personalSalud.setNombre("PERSONAL");
		personalSalud.setApellido("PRUEBA");
		personalSalud.setEspecialidad(especialidad);
		Long personalSaludId = personalSaludRepository.saveAndFlush(personalSalud).getNumSal();

		Paciente paciente = new Paciente();
		paciente.setCedula("T-" + suffix);
		paciente.setNombres("PACIENTE");
		paciente.setApellidos("PRUEBA");
		paciente.setSexo("F");
		pacienteRepository.saveAndFlush(paciente);

		Expediente expediente = new Expediente();
		expediente.setPaciente(paciente);
		expediente.setEstado("ACTIVO");
		expediente.setFechaApertura(today);
		Long expedienteId = expedienteRepository.saveAndFlush(expediente).getNumExp();

		Admision admision = new Admision();
		admision.setExpediente(expediente);
		admision.setFecha(today);
		admision.setMotivo("Prueba de integración");
		admision.setEstado("ADMISIONADO");
		admision.setPersonalSalud(personalSalud);
		Long admisionId = admisionRepository.saveAndFlush(admision).getId();

		Consulta consulta = new Consulta();
		consulta.setAdmision(admision);
		consulta.setMotivo("Prueba de integración");
		consulta.setSintomas("Dato sintético");
		consulta.setDiagnostico("Evaluación de prueba");
		consulta.setFechaConsulta(today);
		consulta.setPersonalSalud(personalSalud);
		Long consultaId = consultaRepository.saveAndFlush(consulta).getId();

		Referencia referencia = new Referencia();
		referencia.setConsulta(consulta);
		referencia.setFecha(today);
		referencia.setMotivo("Referencia de prueba");
		referencia.setPlanTratamiento("Plan sintético");
		referencia.setEstado("PENDIENTE");
		referencia.setEspecialidad(especialidad);
		referencia.setPersonalSalud(personalSalud);
		Long referenciaId = referenciaRepository.saveAndFlush(referencia).getId();

		Terapia terapia = new Terapia();
		terapia.setReferencia(referencia);
		terapia.setNumeroSesion(1L);
		terapia.setFecha(today);
		terapia.setTratamiento("Tratamiento de prueba");
		terapia.setEstadoSesion("PROGRAMADA");
		terapia.setProximaCita(today.plusDays(7));
		terapia.setPersonalSalud(personalSalud);
		Long terapiaId = terapiaRepository.saveAndFlush(terapia).getId();

		NotaEvolucion notaEvolucion = new NotaEvolucion();
		notaEvolucion.setTerapia(terapia);
		notaEvolucion.setFecha(today);
		notaEvolucion.setNotas("Evolución sintética");
		notaEvolucion.setSintomas("Síntomas de prueba");
		notaEvolucion.setPersonalSalud(personalSalud);
		Long notaEvolucionId = notaEvolucionRepository.saveAndFlush(notaEvolucion).getId();

		entityManager.clear();

		assertAll(
				() -> assertEquals("TEST-" + suffix,
						especialidadRepository.findById(especialidadId).orElseThrow().getNombre()),
				() -> assertEquals(especialidadId,
						personalSaludRepository.findById(personalSaludId).orElseThrow()
								.getEspecialidad().getId()),
				() -> assertEquals("T-" + suffix,
						expedienteRepository.findById(expedienteId).orElseThrow()
								.getPaciente().getCedula()),
				() -> assertEquals(expedienteId,
						admisionRepository.findById(admisionId).orElseThrow()
								.getExpediente().getNumExp()),
				() -> assertEquals(admisionId,
						consultaRepository.findById(consultaId).orElseThrow()
								.getAdmision().getId()),
				() -> assertEquals(consultaId,
						referenciaRepository.findById(referenciaId).orElseThrow()
								.getConsulta().getId()),
				() -> assertEquals(referenciaId,
						terapiaRepository.findById(terapiaId).orElseThrow()
								.getReferencia().getId()),
				() -> assertEquals(terapiaId,
						notaEvolucionRepository.findById(notaEvolucionId).orElseThrow()
								.getTerapia().getId()));
	}
}
