import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../../common/decorators/roles.decorator';
import { ApiException } from '../../common/exceptions/api.exception';

@Injectable()
// Compara el rol del usuario autenticado con los roles requeridos por la ruta.
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!user) throw new ApiException(401, 'UNAUTHORIZED', 'Authentication required');
    if (!required.includes(user.rol)) {
      throw new ApiException(403, 'FORBIDDEN', 'Insufficient role');
    }
    return true;
  }
}
