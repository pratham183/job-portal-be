import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module'; // <-- 👈 Add this

@Module({
  imports: [UsersModule], // <-- 👈 Add this
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
