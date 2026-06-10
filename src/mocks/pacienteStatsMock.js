export const pacienteStatsMock = {
  turnosRealizados: 18,
  turnosCancelados: 2,
  proximoTurno: '12 OCT',
  ultimaConsulta: '03 SEP',
};

export function obtenerPacienteStatsMock() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(pacienteStatsMock);
    }, 500);
  });
}
