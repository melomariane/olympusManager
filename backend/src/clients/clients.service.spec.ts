import { Test, TestingModule } from '@nestjs/testing';
import { ClientsService } from './clients.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    client: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe('ClientsService', () => {
    let service: ClientsService;
    let prisma: PrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ClientsService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<ClientsService>(ClientsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a client', async () => {
            const dto = { name: 'Test Client' };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.client.create.mockResolvedValue(expectedResult);

            const result = await service.create(dto);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.client.create).toHaveBeenCalledWith({ data: dto });
        });
    });

    describe('findAll', () => {
        it('should return all clients', async () => {
            const expectedResult = [{ id: '1', name: 'Test Client' }];
            mockPrismaService.client.findMany.mockResolvedValue(expectedResult);

            const result = await service.findAll();
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.client.findMany).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a single client', async () => {
            const expectedResult = { id: '1', name: 'Test Client' };
            mockPrismaService.client.findUnique.mockResolvedValue(expectedResult);

            const result = await service.findOne('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.client.findUnique).toHaveBeenCalledWith({
                where: { id: '1' },
                include: { projects: true },
            });
        });
    });

    describe('update', () => {
        it('should update a client', async () => {
            const dto = { name: 'Updated Client' };
            const expectedResult = { id: '1', ...dto };
            mockPrismaService.client.update.mockResolvedValue(expectedResult);

            const result = await service.update('1', dto);
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.client.update).toHaveBeenCalledWith({
                where: { id: '1' },
                data: dto,
            });
        });
    });

    describe('remove', () => {
        it('should remove a client', async () => {
            const expectedResult = { id: '1', name: 'Test Client' };
            mockPrismaService.client.delete.mockResolvedValue(expectedResult);

            const result = await service.remove('1');
            expect(result).toEqual(expectedResult);
            expect(mockPrismaService.client.delete).toHaveBeenCalledWith({ where: { id: '1' } });
        });
    });
});
