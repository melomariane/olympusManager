import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';
import { ConfigService } from '@nestjs/config';

// O PrismaClient do @prisma/client valida configurações de engine ao instanciar.
// Em ambiente de teste, não temos o motor 'library' disponível, então mockamos
// a PrismaService inteiramente para testar apenas a injeção de dependência.
jest.mock('@prisma/client', () => {
  return {
    PrismaClient: jest.fn().mockImplementation(() => ({
      $connect: jest.fn(),
      $disconnect: jest.fn(),
    })),
  };
});

describe('PrismaService', () => {
  let service: PrismaService;

  const mockConfigService = {
    getOrThrow: jest.fn().mockReturnValue(
      'sqlserver://localhost:1433;database=master;integratedSecurity=true;trustServerCertificate=true'
    ),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PrismaService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
