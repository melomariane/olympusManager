import { Test, TestingModule } from '@nestjs/testing';
import { SchedulesService } from './schedules.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    schedule: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('SchedulesService', () => {
    let service: SchedulesService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                SchedulesService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<SchedulesService>(SchedulesService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a schedule record', async () => {
            const dto = { projectId: 'p1', milestone: 'M1', targetDate: new Date() };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.schedule.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.schedule.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all schedules', async () => {
            const expectedResult = [{ id: '1', milestone: 'M1' }];
            mockPrismaService.schedule.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.schedule.findMany).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a single schedule record', async () => {
            const expectedResult = { id: '1', milestone: 'M1' };
            mockPrismaService.schedule.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.schedule.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
            });
        });
    });

    describe('update', () => {
        it('should update a schedule record', async () => {
            const dto = { milestone: 'M2' };
            const expectedResult = { id: '1', milestone: 'M2' };
            mockPrismaService.schedule.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.schedule.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove a schedule record', async () => {
            const expectedResult = { id: '1', milestone: 'M1' };
            mockPrismaService.schedule.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.schedule.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
