import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsService } from './projects.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    project: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('ProjectsService', () => {
    let service: ProjectsService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ProjectsService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<ProjectsService>(ProjectsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a project', async () => {
            const dto = { name: 'Test Project', clientId: 'client-1' };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.project.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.project.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all projects with inclusions', async () => {
            const expectedResult = [{ id: '1', name: 'Test Project' }];
            mockPrismaService.project.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.project.findMany).toHaveBeenCalledWith({
                include: {
                    client: true,
                    schedules: true,
                    investments: true,
                    finances: true,
                    allocations: true,
                },
            });
        });
    });

    describe('findOne', () => {
        it('should return a single project with inclusions', async () => {
            const expectedResult = { id: '1', name: 'Test Project' };
            mockPrismaService.project.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.project.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
                include: {
                    client: true,
                    schedules: true,
                    investments: true,
                    finances: true,
                    allocations: true,
                },
            });
        });
    });

    describe('update', () => {
        it('should update a project', async () => {
            const dto = { name: 'Updated Project' };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.project.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto as any);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.project.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove a project', async () => {
            const expectedResult = { id: '1', name: 'Test Project' };
            mockPrismaService.project.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.project.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
