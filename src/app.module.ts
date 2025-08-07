import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
     password: String(process.env.DB_PASSWORD), // ✅ Cast to string
      database: process.env.DB_NAME,
      synchronize: true, // Creates tables automatically in dev
      autoLoadEntities: true, // Will auto-load your entities
        ssl: {
    rejectUnauthorized: false, // ✅ Accept self-signed certs (for dev)
  },
    }),
    UsersModule,
    AuthModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
