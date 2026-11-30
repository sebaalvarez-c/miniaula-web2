import { SetMetadata } from '@nestjs/common';

// Esta metadata la consulta RolesGuard para restringir rutas por rol.
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
