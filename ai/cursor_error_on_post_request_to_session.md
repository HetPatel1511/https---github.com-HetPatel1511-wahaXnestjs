# Error on POST request to sessions
_Exported on 10/1/2025 at 18:23:17 GMT+5:30 from Cursor (1.6.35)_

---

**User**

{
    "timestamp": "2025-10-01T06:45:26.389Z",
    "path": "/waha/sessions",
    "method": "POST",
    "status": 404,
    "code": "Not Found",
    "message": "Cannot POST /waha/sessions"
}

response on calling POST waha/sessions

---

**Cursor**

I can see you're getting a 404 error when trying to POST to `/waha/sessions`. Let me examine the current sessions controller to understand the routing issue.


I can see that the `SessionsController` has a `@Post()` method defined on line 18, which should handle POST requests to `/waha/sessions`. The 404 error suggests that the route isn't being registered properly. Let me check if this controller is properly imported and registered in the module.


I found the issue! The `SessionsController` is not registered in the `WahaModule`. The module only has `WahaController` in its controllers array, but it's missing the `SessionsController`. Let me fix this by adding the `SessionsController` to the module.


```typescript
// generated-with-ai
import { Module } from '@nestjs/common';
import { WahaService } from './waha.service';
import { WahaController } from './waha.controller';
import { SessionsController } from './sessions.controller';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WahaSession } from '../entities/waha-session.entity';

@Module({
	imports: [ConfigModule, TypeOrmModule.forFeature([WahaSession])],
	providers: [WahaService],
	controllers: [WahaController, SessionsController],
	exports: [WahaService],
})
export class WahaModule {}



```

Perfect! I've fixed the issue by adding the `SessionsController` to the `WahaModule`. The problem was that the `SessionsController` was defined but not registered in the module's controllers array, which is why NestJS couldn't find the route and returned a 404 error.

Here's what I changed:

1. **Added the import** for `SessionsController` on line 5
2. **Added `SessionsController`** to the controllers array on line 13

Now the POST `/waha/sessions` endpoint should work properly. The controller has:
- A `@Post()` method that creates a new session with `externalSessionId` and sets status to 'created'
- Proper authentication guards (`AuthGuard('jwt')` and `TenantGuard`)
- Required `x-tenant-id` header for tenant isolation

You should now be able to make POST requests to `/waha/sessions` with a JSON body containing `externalSessionId`.

