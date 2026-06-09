class ObraSocial {
  #id;
  #nombre;
  #planes;

  static numId = 1;

  constructor(nombre, planes = []) {
    this.#id = String(ObraSocial.numId);
    this.#nombre = nombre;
    this.#planes = planes;

    ObraSocial.numId++;
  }

  get id() {
    return this.#id;
  }

  get nombre() {
    return this.#nombre;
  }

  get planes() {
    return this.#planes;
  }
}

export const obrasSocialesMock = [
  new ObraSocial('OSDE', ['210', '310', '410', '510']),
  new ObraSocial('Swiss Medical', ['SMG20', 'SMG30', 'SMG40']),
  new ObraSocial('Galeno', ['220', '330', '440']),
  new ObraSocial('Medifé', ['Bronce', 'Plata', 'Oro']),
  new ObraSocial('Sancor Salud', ['1000', '2000', '3000']),
];

export default ObraSocial;