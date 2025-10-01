// generated-with-ai
import { SetMetadata } from '@nestjs/common';

/**
 * Role-Based Access Control (RBAC) System
 * 
 * Role Hierarchy and Permissions:
 * 
 * TENANT_ADMIN:
 * - Full control over tenant configuration
 * - Create, read, update, delete users
 * - Create, read, stop sessions
 * - Send messages
 * - Read all tenant data
 * 
 * MANAGER:
 * - Send messages
 * - Read sessions and messages
 * 
 * AGENT:
 * - Send messages
 * - Read sessions and messages
 * 
 * AUDITOR:
 * - Read-only access to all tenant data
 * - View tenants, users, sessions, and messages
 * - Cannot create, update, or delete any resources
 */
export type Role = 'TENANT_ADMIN' | 'MANAGER' | 'AGENT' | 'AUDITOR';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);


