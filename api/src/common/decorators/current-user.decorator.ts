import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Permite recibir request.user como parámetro del controller.
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
