// generated-with-ai
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, Role } from './roles';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user as { tenantId: string; role: Role } | undefined;
    const requestedTenantId = request.headers['x-tenant-id'] as string | undefined;
    if (!user || !requestedTenantId || user.tenantId !== requestedTenantId) {
      throw new ForbiddenException('Tenant scope violation');
    }
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) return true;
    if (!requiredRoles.includes(user.role)) throw new ForbiddenException('Insufficient role');
    return true;
  }
}


