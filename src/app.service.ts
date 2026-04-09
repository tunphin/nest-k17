import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}
  getHello(): string {
    return 'Hello World!';
  }
  testData(): string {
    return 'nesst';
  }

  async testDB() {
    const count = await this.prisma.user.count();
    return {
      db: 'ok',
      userCount: count,
    };
  }
}
