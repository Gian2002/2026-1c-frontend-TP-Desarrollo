describe('Flujo E2E de Reserva de Turno (Mockeado)', () => {
  const patientToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibm9tYnJlIjoiUm9iZXJ0byIsInJvbCI6InBhY2llbnRlIiwiZXhwIjo5OTk5OTk5OTk5fQ.dummy';
  const doctorToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Miwibm9tYnJlIjoiRG9jdG9yYSBTdXNhbmEiLCJyb2wiOiJtZWRpY28iLCJleHAiOjk5OTk5OTk5OTl9.dummy';

  beforeEach(() => {
    // Interceptar llamadas a los catálogos
    cy.intercept('GET', '**/sedes', { body: [{ id: '1', nombre: 'Sede Central' }] }).as('getSedes');
    cy.intercept('GET', '**/medicos', { body: [{ id: '2', nombre: 'Doctora Susana' }] }).as('getMedicos');
    cy.intercept('GET', '**/especialidades', { body: [{ id: '1', nombre: 'Cardiología' }] }).as('getEspecialidades');
    cy.intercept('GET', '**/practicas', { body: [] }).as('getPracticas');
    cy.intercept('GET', '**/obrasSociales', { body: [] }).as('getObrasSociales');

    // Interceptar obtención del perfil (usePacienteActual lo llama)
    cy.intercept('GET', '**/usuarios/1/perfil*', {
      body: { perfilId: 1 }
    }).as('getPerfil');

    // Interceptar datos del paciente actual
    cy.intercept('GET', '**/pacientes/1', {
      body: {
        id: 1,
        nombre: 'Roberto',
        email: 'paciente@test.com',
        obraSocialId: null,
      }
    }).as('getPaciente');
  });

  it('Paciente se loguea, solicita un turno, y el médico lo confirma', () => {
    // ==============================================
    // 1. FLUJO DEL PACIENTE
    // ==============================================
    
    // Mock login del paciente
    cy.intercept('POST', '**/usuarios/login', (req) => {
      expect(req.body.email).to.equal('paciente@test.com');
      req.reply({ token: patientToken });
    }).as('loginPaciente');

    cy.visit('/login');
    cy.get('input[placeholder="Ingresá tu email"]').type('paciente@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    
    cy.wait('@loginPaciente');
    
    // Debería navegar al home del paciente
    cy.url().should('include', '/paciente/home');
    
    // Ir a buscar turnos
    cy.contains('Buscar turnos').click();
    cy.url().should('include', '/paciente/buscar');
    
    // Esperar a que cargue el perfil y/o el paciente
    cy.wait('@getPerfil');
    
    // Mock de búsqueda de turnos
    cy.intercept('GET', '**/turnos/disponibles*', {
      body: {
        resultados: [
          {
            fechaHora: '2027-10-15T10:00:00.000Z',
            medicoId: 2,
            medicoNombre: 'Doctora Susana',
            sede: { id: 1, nombre: 'Sede Central' },
            especialidad: { id: 1, nombre: 'Cardiología' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('buscarTurnos');

    // Navegar por el asistente de búsqueda (tiene 4 pasos)
    // Paso 0: Sede
    cy.contains('¿En qué sede?').should('be.visible');
    cy.contains('button', 'Siguiente').click();

    // Paso 1: Servicio (Obligatorio)
    cy.contains('¿Qué especialidad').should('be.visible');
    // Esperamos a que la opción esté disponible antes de seleccionarla
    cy.get('select').should('contain', 'Cardiología').select('esp:1');
    cy.contains('button', 'Siguiente').click();

    // Paso 2: Médico
    cy.contains('¿Con qué médico?').should('be.visible');
    cy.contains('button', 'Siguiente').click();

    // Paso 3: Fechas
    cy.contains('Dejá las fechas vacías').should('be.visible');
    cy.contains('button', 'Buscar turnos').click();
    
    // Esperar a que se traigan los turnos
    cy.wait('@buscarTurnos');
    
    // Seleccionar el turno
    cy.contains('Doctora Susana')
      .parents('.turno-slot-card')
      .find('button')
      .contains('Seleccionar')
      .click();

    // Confirmar en el modal/diálogo que se abre
    cy.intercept('POST', '**/turnos', {
      body: {
        message: 'Turno reservado con éxito',
        data: [{ id: 100, estado: 'RESERVADO' }]
      }
    }).as('reservarTurno');

    // Abrir el carrito y confirmar
    cy.contains('button', 'Ver resumen').click();
    cy.contains('button', 'Confirmar').click();
    cy.wait('@reservarTurno');

    // Modal de "Resultado de la reserva"
    cy.contains('Resultado de la reserva').should('be.visible');
    cy.contains('button', 'Entendido').click();

    // Desloguearse
    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();
    
    // Al cerrar sesión debe navegar al login y limpiar todo
    cy.url().should('include', '/login');

    // ==============================================
    // 2. FLUJO DEL MÉDICO
    // ==============================================

    // Mock login del médico
    cy.intercept('POST', '**/usuarios/login', (req) => {
      expect(req.body.email).to.equal('medico@test.com');
      req.reply({ token: doctorToken });
    }).as('loginMedico');

    cy.visit('/login');
    cy.get('input[placeholder="Ingresá tu email"]').type('medico@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    
    cy.wait('@loginMedico');
    
    // Navegar al home del medico
    cy.url().should('include', '/medico/home');

    // Interceptar turnos del medico
    cy.intercept('GET', '**/medicos/2/turnos*', {
      body: {
        resultados: [
          {
            id: 100,
            estado: 'RESERVADO',
            fechaHora: '2027-10-15T10:00:00.000Z',
            medico: { id: 2, nombre: 'Doctora Susana' },
            sede: { id: 1, nombre: 'Sede Central' },
            paciente: { id: 1, nombre: 'Roberto' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosMedico');

    // Ir a Mis Turnos
    cy.contains('Mis turnos').click();
    cy.wait('@turnosMedico');

    // El turno debe aparecer en la lista
    cy.contains('Roberto').should('be.visible');

    // Interceptar el patch de aceptar
    cy.intercept('PATCH', '**/turnos/100/aceptar', {
      body: { 
        message: 'Turno aceptado',
        data: {
          id: 100,
          estado: 'CONFIRMADO',
          fechaHora: '2027-10-15T10:00:00.000Z',
          medico: { id: 2, nombre: 'Doctora Susana' },
          sede: { id: 1, nombre: 'Sede Central' },
          paciente: { id: 1, nombre: 'Roberto' }
        }
      }
    }).as('aceptarTurno');

    // En la card del turno, tocar Confirmar
    cy.contains('Roberto')
      .parents('.turno-card')
      .find('button')
      .contains('Confirmar')
      .click();
    
    cy.wait('@aceptarTurno');

    cy.intercept('GET', '**/medicos/2/turnos*', {
      body: {
        resultados: [
          {
            id: 100,
            estado: 'CONFIRMADO',
            fechaHora: '2027-10-15T10:00:00.000Z',
            medico: { id: 2, nombre: 'Doctora Susana' },
            sede: { id: 1, nombre: 'Sede Central' },
            paciente: { id: 1, nombre: 'Roberto' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosMedicoActualizados');
  });

  it('Medico confirma, Paciente reprograma, Medico cancela', () => {
    // Intercept global para login en este test
    cy.intercept('POST', '**/usuarios/login', (req) => {
      if (req.body.email === 'medico@test.com') req.reply({ token: doctorToken });
      else req.reply({ token: patientToken });
    }).as('login');

    // 1. MÉDICO CONFIRMA
    cy.visit('/login');
    cy.get('input[placeholder="Ingresá tu email"]').type('medico@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');
    
    // Interceptar turnos del medico (PENDIENTE)
    cy.intercept('GET', '**/medicos/2/turnos*', {
      body: {
        resultados: [
          {
            id: 100, estado: 'RESERVADO', fechaHora: '2027-10-15T10:00:00.000Z',
            medico: { id: 2, nombre: 'Doctora Susana' },
            sede: { id: 1, nombre: 'Sede Central' },
            paciente: { id: 1, nombre: 'Roberto' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosMedicoPendiente');

    cy.contains('Mis turnos').click();
    cy.wait('@turnosMedicoPendiente');

    // Confirmar
    cy.intercept('PATCH', '**/turnos/100/aceptar', {
      body: { message: 'Turno aceptado', data: { id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-15T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } } }
    }).as('aceptarTurno');
    cy.contains('Roberto').parents('.turno-card').find('button').contains('Confirmar').click();
    cy.wait('@aceptarTurno');

    // Desloguearse
    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();

    // 2. PACIENTE REPROGRAMA
    cy.get('input[placeholder="Ingresá tu email"]').type('paciente@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');

    cy.intercept('GET', '**/pacientes/1/turnos*', {
      body: {
        resultados: [
          {
            id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-15T10:00:00.000Z',
            medico: { id: 2, nombre: 'Doctora Susana' },
            sede: { id: 1, nombre: 'Sede Central' },
            paciente: { id: 1, nombre: 'Roberto' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosPacienteConfirmado');

    cy.contains('Mis turnos').click();
    cy.wait('@turnosPacienteConfirmado');

    // Reprogramar
    cy.intercept('GET', '**/turnos/100', {
      body: { id: 100, medico: { id: 2 }, paciente: { id: 1 }, sede: { id: 1 }, especialidad: { id: 1 } }
    }).as('getTurnoDetalle');

    cy.intercept('GET', '**/turnos/disponibles*', {
      body: {
        resultados: [
          {
            fechaHora: '2027-10-16T10:00:00.000Z',
            medicoId: 2, medicoNombre: 'Doctora Susana',
            sede: { id: 1, nombre: 'Sede Central' },
            especialidad: { id: 1, nombre: 'Cardiología' }
          }
        ]
      }
    }).as('getNuevosSlots');

    cy.contains('Doctora Susana').parents('.turno-card').find('button').contains('Reprogramar').click();
    cy.wait('@getTurnoDetalle');
    cy.wait('@getNuevosSlots');

    cy.get('input[name="disponibilidad"][value="2027-10-16T10:00:00.000Z"]').click();
    
    cy.intercept('PATCH', '**/turnos/100/reprogramar', {
      body: { message: 'Turno reprogramado', data: { id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-16T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } } }
    }).as('reprogramarTurno');
    
    cy.contains('button', 'Confirmar nuevo turno').click();
    cy.wait('@reprogramarTurno');

    // Desloguearse
    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();

    // 3. MÉDICO CANCELA
    cy.get('input[placeholder="Ingresá tu email"]').type('medico@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');

    cy.intercept('GET', '**/medicos/2/turnos*', {
      body: {
        resultados: [
          {
            id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-16T10:00:00.000Z',
            medico: { id: 2, nombre: 'Doctora Susana' },
            sede: { id: 1, nombre: 'Sede Central' },
            paciente: { id: 1, nombre: 'Roberto' }
          }
        ],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosMedicoReprogramado');

    cy.contains('Mis turnos').click();
    cy.wait('@turnosMedicoReprogramado');

    cy.contains('Roberto').parents('.turno-card').find('button').contains('Cancelar').click();

    cy.intercept('PATCH', '**/turnos/100/cancelar', {
      body: { message: 'Turno cancelado', data: { id: 100, estado: 'CANCELADO', fechaHora: '2027-10-16T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } } }
    }).as('cancelarTurno');

    cy.contains('button', 'Sí, cancelar').click();
    cy.wait('@cancelarTurno');

    // Desloguearse
    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();

    // 4. PACIENTE VE NOTIFICACIÓN
    cy.intercept('GET', '**/usuarios/1/notificacionesNuevas*', {
      body: {
        data: [
          { id: 99, mensaje: 'Cancelación: El turno con Doctora Susana del 2027-10-15T10:00:00.000Z fue cancelado', leida: false, fechaHoraCreacion: '2027-10-15T10:00:00.000Z' }
        ],
        pagination: { totalPages: 1 }
      }
    }).as('getNotifsPaciente');

    cy.get('input[placeholder="Ingresá tu email"]').type('paciente@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');
    
    // Esperar explícitamente a las notificaciones si la llamada no arranca de inmediato
    cy.wait('@getNotifsPaciente');

    cy.get('.bell').click();
    cy.contains('Cancelación: El turno con Doctora Susana').should('be.visible');
  });

  it('Medico confirma, Paciente cancela', () => {
    // Intercept global para login en este test
    cy.intercept('POST', '**/usuarios/login', (req) => {
      if (req.body.email === 'medico@test.com') req.reply({ token: doctorToken });
      else req.reply({ token: patientToken });
    }).as('login');

    // 1. MÉDICO CONFIRMA
    cy.visit('/login');
    cy.get('input[placeholder="Ingresá tu email"]').type('medico@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');
    
    cy.intercept('GET', '**/medicos/2/turnos*', {
      body: {
        resultados: [{ id: 100, estado: 'RESERVADO', fechaHora: '2027-10-15T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } }],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosMedicoPendiente2');

    cy.contains('Mis turnos').click();
    cy.wait('@turnosMedicoPendiente2');

    cy.intercept('PATCH', '**/turnos/100/aceptar', {
      body: { message: 'Turno aceptado', data: { id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-15T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } } }
    }).as('aceptarTurno2');
    cy.contains('Roberto').parents('.turno-card').find('button').contains('Confirmar').click();
    cy.wait('@aceptarTurno2');

    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();

    // 2. PACIENTE CANCELA
    cy.get('input[placeholder="Ingresá tu email"]').type('paciente@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');

    cy.intercept('GET', '**/pacientes/1/turnos*', {
      body: {
        resultados: [{ id: 100, estado: 'CONFIRMADO', fechaHora: '2027-10-15T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } }],
        paginacion: { totalPaginas: 1, totalResultados: 1 }
      }
    }).as('turnosPacienteConfirmado2');

    cy.contains('Mis turnos').click();
    cy.wait('@turnosPacienteConfirmado2');

    cy.contains('Doctora Susana').parents('.turno-card').find('button').contains('Cancelar').click();
    
    cy.intercept('PATCH', '**/turnos/100/cancelar', {
      body: { message: 'Turno cancelado', data: { id: 100, estado: 'CANCELADO', fechaHora: '2027-10-15T10:00:00.000Z', medico: { id: 2, nombre: 'Doctora Susana' }, sede: { id: 1, nombre: 'Sede Central' }, paciente: { id: 1, nombre: 'Roberto' } } }
    }).as('cancelarTurno2');

    cy.contains('button', 'Sí, cancelar').click();
    cy.wait('@cancelarTurno2');

    cy.get('.sm-top__logout').click();
    cy.contains('button', 'Sí, cerrar sesión').click();

    // 3. MEDICO VE NOTIFICACIÓN
    cy.intercept('GET', '**/usuarios/2/notificacionesNuevas*', {
      body: {
        data: [{ id: 98, mensaje: 'Cancelación: El turno con Roberto del 2027-10-15T10:00:00.000Z fue cancelado', leida: false, fechaHoraCreacion: '2027-10-15T10:00:00.000Z' }],
        pagination: { totalPages: 1 }
      }
    }).as('getNotifsMedico');

    cy.get('input[placeholder="Ingresá tu email"]').type('medico@test.com');
    cy.get('input[placeholder="Ingresá tu contraseña"]').type('password123');
    cy.contains('button', 'Iniciar sesión').click();
    cy.wait('@login');
    cy.wait('@getNotifsMedico');

    cy.get('.bell').click();
    cy.contains('Cancelación: El turno con Roberto').should('be.visible');
  });
});
