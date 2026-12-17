import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TestingCase } from '@prisma/client';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { RedisService } from '../../../../common/redis/redis.service';
import { GetTestingCasesQuery } from './get-testing-cases.query';

export const TESTING_CACHE_KEY = 'portfolio:testing:all';

@QueryHandler(GetTestingCasesQuery)
export class GetTestingCasesHandler
  implements IQueryHandler<GetTestingCasesQuery>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(): Promise<TestingCase[]> {
    const cached = await this.redis.get<TestingCase[]>(TESTING_CACHE_KEY);
    if (cached) {
      return cached;
    }

    const cases = await this.prisma.testingCase.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });

    await this.redis.set(TESTING_CACHE_KEY, cases);
    return cases;
  }
}
