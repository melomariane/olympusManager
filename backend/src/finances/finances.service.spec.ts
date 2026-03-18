import { Test, TestingModule } from '@nestjs/testing';
import { FinancesService } from './finances.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    finance: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('FinancesService', () => {
    let service: FinancesService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                FinancesService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<FinancesService>(FinancesService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a finance record', async () => {
            const dto = { projectId: 'p1', category: 'Receivable', amount: 100, description: 'Test', dueDate: new Date() };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.finance.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.finance.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all finances', async () => {
            const expectedResult = [{ id: '1', amount: 100 }];
            mockPrismaService.finance.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.finance.findMany).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a single finance record', async () => {
            const expectedResult = { id: '1', amount: 100 };
            mockPrismaService.finance.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.finance.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
            });
        });
    });

    describe('update', () => {
        it('should update a finance record', async () => {
            const dto = { amount: 200 };
            const expectedResult = { id: '1', amount: 200 };
            mockPrismaService.finance.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.finance.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove a finance record', async () => {
            const expectedResult = { id: '1', amount: 100 };
            mockPrismaService.finance.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.finance.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
