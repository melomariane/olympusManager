import { Test, TestingModule } from '@nestjs/testing';
import { InvestmentsService } from './investments.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    investment: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('InvestmentsService', () => {
    let service: InvestmentsService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                InvestmentsService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<InvestmentsService>(InvestmentsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create an investment record', async () => {
            const dto = { projectId: 'p1', description: 'Test', amount: 500 };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.investment.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.investment.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all investments', async () => {
            const expectedResult = [{ id: '1', amount: 500 }];
            mockPrismaService.investment.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.investment.findMany).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a single investment record', async () => {
            const expectedResult = { id: '1', amount: 500 };
            mockPrismaService.investment.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.investment.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
            });
        });
    });

    describe('update', () => {
        it('should update an investment record', async () => {
            const dto = { amount: 600 };
            const expectedResult = { id: '1', amount: 600 };
            mockPrismaService.investment.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.investment.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove an investment record', async () => {
            const expectedResult = { id: '1', amount: 500 };
            mockPrismaService.investment.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.investment.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
