import { Injectable, NotFoundException } from '@nestjs/common';
import { Project } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { DEVELOPMENT_CURRENT_USER_ID } from './constants/development-user';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    return this.prisma.$transaction(async (transaction) => {
      const project = await transaction.project.create({
        data: {
          ...createProjectDto,
          createdById: DEVELOPMENT_CURRENT_USER_ID,
        },
      });

      await transaction.projectMember.create({
        data: {
          projectId: project.id,
          role: 'OWNER',
          userId: DEVELOPMENT_CURRENT_USER_ID,
        },
      });

      return project;
    });
  }

  async findAll(): Promise<Project[]> {
    return this.prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      where: { createdById: DEVELOPMENT_CURRENT_USER_ID },
    });
  }

  async findOne(projectId: string): Promise<Project> {
    return this.findOwnedProjectOrThrow(projectId);
  }

  async update(projectId: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    await this.findOwnedProjectOrThrow(projectId);

    return this.prisma.project.update({
      data: updateProjectDto,
      where: { id: projectId },
    });
  }

  async remove(projectId: string): Promise<void> {
    await this.findOwnedProjectOrThrow(projectId);

    await this.prisma.project.delete({
      where: { id: projectId },
    });
  }

  private async findOwnedProjectOrThrow(projectId: string): Promise<Project> {
    const project = await this.prisma.project.findFirst({
      where: {
        createdById: DEVELOPMENT_CURRENT_USER_ID,
        id: projectId,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found.');
    }

    return project;
  }
}
