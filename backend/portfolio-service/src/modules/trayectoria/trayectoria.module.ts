import { Module } from '@nestjs/common';
import { TestingModule } from './testing/testing.module';

@Module({
  imports: [TestingModule],
  exports: [TestingModule],
})
export class TrayectoriaModule {}
