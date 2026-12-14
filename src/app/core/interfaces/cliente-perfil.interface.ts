export interface ClientePerfil {
  id: number;
  email: string;
  nombres: string | null;
  apellidos: string | null;
  tipoDocumento: string | null;
  numeroDocumento: string | null;
  telefono: string | null;
  fechaNacimiento: string | null;
}

export interface ClientePerfilUpdate {
  nombres: string | null;
  apellidos: string | null;
  tipoDocumento: string | null;
  numeroDocumento: string | null;
  telefono: string | null;
  fechaNacimiento: string | null;
}
