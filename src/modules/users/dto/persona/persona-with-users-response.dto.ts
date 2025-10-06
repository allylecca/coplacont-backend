import { Expose, Type } from 'class-transformer';

export class UserInPersonaResponseDto {
  @Expose()
  id: number;

  @Expose()
  nombre: string;

  @Expose()
  email: string;

  @Expose()
  habilitado: boolean;

  @Expose()
  esPrincipal: boolean;

  @Expose()
  roles: string[];
}

export class PersonaWithUsersResponseDto {
  @Expose()
  id: number;

  @Expose()
  nombreEmpresa: string;

  @Expose()
  ruc: string;

  @Expose()
  razonSocial: string;

  @Expose()
  telefono: string;

  @Expose()
  direccion: string;

  @Expose()
  habilitado: boolean;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  totalUsuarios: number;

  @Expose()
  usuariosActivos: number;

  @Expose()
  @Type(() => UserInPersonaResponseDto)
  usuarios: UserInPersonaResponseDto[];
}