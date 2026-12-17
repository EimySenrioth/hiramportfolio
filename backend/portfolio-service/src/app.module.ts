import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventsModule } from './common/events/events.module';
import { HealthModule } from './common/health/health.module';
import { PrismaModule } from './common/prisma/prisma.module';
import { RedisModule } from './common/redis/redis.module';
import { StorageModule } from './common/storage/storage.module';
import { CvModule } from './modules/cv/cv.module';
import { InicioModule } from './modules/inicio/inicio.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { TrayectoriaModule } from './modules/trayectoria/trayectoria.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    RedisModule,
    EventsModule,
    StorageModule,
    HealthModule,
    InicioModule,
    CvModule,
    ProjectsModule,
    TrayectoriaModule,
  ],
})
export class AppModule {}
