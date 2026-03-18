import { Test, TestingModule } from '@nestjs/testing';
import { AllocationsService } from './allocations.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    allocation: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('AllocationsService', () => {
    let service: AllocationsService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AllocationsService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<AllocationsService>(AllocationsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create an allocation record', async () => {
            const dto = { projectId: 'p1', role: 'Dev', hours: 40, startDate: new Date(), endDate: new Date() };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.allocation.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.allocation.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all allocations', async () => {
            const expectedResult = [{ id: '1', role: 'Dev' }];
            mockPrismaService.allocation.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.allocation.findMany).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a single allocation record', async () => {
            const expectedResult = { id: '1', role: 'Dev' };
            mockPrismaService.allocation.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.allocation.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
            });
        });
    });

    describe('update', () => {
        it('should update an allocation record', async () => {
            const dto = { hours: 50 };
            const expectedResult = { id: '1', hours: 50 };
            mockPrismaService.allocation.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.allocation.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove an allocation record', async () => {
            const expectedResult = { id: '1', role: 'Dev' };
            mockPrismaService.allocation.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.allocation.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
