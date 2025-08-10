class Paciente {
  constructor(nombre, edad, rut, diagnostico) {
    this._nombre = nombre;
    this._edad = edad;
    this._rut = rut;
    this._diagnostico = diagnostico;
  }

  get nombre() { return this._nombre; }
  get edad() { return this._edad; }
  get rut() { return this._rut; }
  get diagnostico() { return this._diagnostico; }

  set nombre(nuevoNombre) { this._nombre = nuevoNombre; }
  set edad(nuevaEdad) { this._edad = nuevaEdad; }
  set rut(nuevoRut) { this._rut = nuevoRut; }
  set diagnostico(nuevoDiagnostico) { this._diagnostico = nuevoDiagnostico; }
}

class Consultorio {
  constructor(nombre, pacientes = []) {
    this.nombre = nombre;
    this.pacientes = pacientes;
  }

  mostrarPacientes() {
    this.pacientes.forEach(paciente => {
      console.log(`Nombre: ${paciente.nombre}`);
      console.log(`Edad: ${paciente.edad}`);
      console.log(`RUT: ${paciente.rut}`);
      console.log(`Diagnóstico: ${paciente.diagnostico}`);
      console.log("-------------------------");
    });
  }

  buscarPorNombre(nombre) {
    const resultado = this.pacientes.filter(
      paciente => paciente.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (resultado.length > 0) {
      resultado.forEach(paciente => {
        console.log(`Nombre: ${paciente.nombre}`);
        console.log(`Edad: ${paciente.edad}`);
        console.log(`RUT: ${paciente.rut}`);
        console.log(`Diagnóstico: ${paciente.diagnostico}`);
        console.log("-------------------------");
      });
    } else {
      console.log(`No se encontró paciente con el nombre: ${nombre}`);
    }
  }
}

const paciente1 = new Paciente("Juan Pérez", 30, "12.345.678-9", "Gripe");
const paciente2 = new Paciente("María López", 25, "11.222.333-4", "Alergia");
const paciente3 = new Paciente("Carlos Soto", 40, "15.666.777-8", "Diabetes");

const consultorio = new Consultorio("Consultorio Central", [paciente1, paciente2, paciente3]);

console.log("=== Lista de pacientes ===");
consultorio.mostrarPacientes();

console.log("=== Búsqueda por nombre ===");
consultorio.buscarPorNombre("María López");
