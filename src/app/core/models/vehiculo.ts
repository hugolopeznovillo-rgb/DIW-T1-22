export interface Vehiculo {
  id: string;
  nombre: string;
  anio: number;
  categoria: string;
  potencia: number;
  historial: string;
  destacado: boolean;
  imagen: string;
  alt: string;
  autorImagen: string;
  fuenteImagen: string;
  licenciaImagen: string;
  enlaceLicencia: string;
  cambiosImagen?: string;
  propietario: string;
  ubicacion: string;
  estado: string;
  precio: number;
  kilometraje: number;
  matricula: string;
  motor: string;
  transmision: string;
  combustible: string;
}
