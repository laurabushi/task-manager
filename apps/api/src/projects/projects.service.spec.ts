import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DEVELOPMENT_CURRENT_USER_ID } from './constants/development-user';
import { ProjectsService } from './projects.service';

const project = {
  createdAt: new Date('2026-08-15T10:00:00.000Z'),
  createdById: DEVELOPMENT_CURRENT_USER_ID,
  description: 'A test project.',
  id: '11111111-1111-4111-8111-111111111111',
  name: 'Test project',
  status: 'ACTIVE' as const,
  updatedAt: new Date('2026-08-15T10:00:00.000Z'),
};

describe('ProjectsService', () => {
  const transaction = {
    project: {
      create: jest.fn(),
    },
    projectMember: {
      create: jest.fn(),
    },
  };
  const prisma = {
    $transaction: jest.fn(),
    project: {
      delete: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
  };
  const service = new ProjectsService(prisma as unknown as PrismaService);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a project and owner membership in one transaction', async () => {
    transaction.project.create.mockResolvedValue(project);
    prisma.$transaction.mockImplementation(
      (callback: (client: typeof transaction) => Promise<typeof project>) => callback(transaction),
    );

    await expect(
      service.create({ description: 'A test project.', name: 'Test project' }),
    ).resolves.toEqual(project);

    expect(transaction.project.create).toHaveBeenCalledWith({
      data: {
        createdById: DEVELOPMENT_CURRENT_USER_ID,
        description: 'A test project.',
        name: 'Test project',
      },
    });
    expect(transaction.projectMember.create).toHaveBeenCalledWith({
      data: {
        projectId: project.id,
        role: 'OWNER',
        userId: DEVELOPMENT_CURRENT_USER_ID,
      },
    });
  });

  it('lists only projects created by the temporary current user', async () => {
    prisma.project.findMany.mockResolvedValue([project]);

    await expect(service.findAll()).resolves.toEqual([project]);

    expect(prisma.project.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
      where: { createdById: DEVELOPMENT_CURRENT_USER_ID },
    });
  });

  it('does not update a missing or out-of-scope project', async () => {
    prisma.project.findFirst.mockResolvedValue(null);

    await expect(service.update(project.id, { name: 'Updated project' })).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prisma.project.update).not.toHaveBeenCalled();
  });

  it('updates an owned project after checking its scope', async () => {
    prisma.project.findFirst.mockResolvedValue(project);
    prisma.project.update.mockResolvedValue({ ...project, name: 'Updated project' });

    await expect(service.update(project.id, { name: 'Updated project' })).resolves.toMatchObject({
      name: 'Updated project',
    });

    expect(prisma.project.update).toHaveBeenCalledWith({
      data: { name: 'Updated project' },
      where: { id: project.id },
    });
  });
});
