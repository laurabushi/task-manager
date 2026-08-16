import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { configureApp } from './../src/app.setup';
import { PrismaService } from './../src/prisma/prisma.service';
import { DEVELOPMENT_CURRENT_USER_ID } from './../src/projects/constants/development-user';

type ProjectResponse = {
  id: string;
  status: string;
};

type ValidationErrorResponse = {
  details: string[];
};

describe('Projects API (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let createdProjectId: string | undefined;

  beforeAll(() => {
    const databaseUrl = process.env.DATABASE_URL;

    if (process.env.NODE_ENV !== 'test' || !databaseUrl?.includes('task_manager_test')) {
      throw new Error(
        'E2E tests require NODE_ENV=test and a DATABASE_URL for task_manager_test. Check .env.test.',
      );
    }
  });

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    await prisma.user.upsert({
      where: { id: DEVELOPMENT_CURRENT_USER_ID },
      update: {},
      create: {
        id: DEVELOPMENT_CURRENT_USER_ID,
        email: 'e2e-current-user@example.test',
        name: 'E2E Current User',
        passwordHash: 'not-used-until-the-authentication-phase',
      },
    });
  });

  afterEach(async () => {
    if (createdProjectId) {
      await prisma.project.delete({ where: { id: createdProjectId } });
      createdProjectId = undefined;
    }

    await app.close();
  });

  it('creates, reads, updates, and deletes a project', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/api/v1/projects')
      .send({
        description: 'Created by the HTTP integration test and removed after it finishes.',
        name: 'HTTP integration test project',
      })
      .expect(201);

    const createdProject = createResponse.body as ProjectResponse;
    createdProjectId = createdProject.id;
    expect(createResponse.body).toMatchObject({
      name: 'HTTP integration test project',
      status: 'ACTIVE',
    });

    const readResponse = await request(app.getHttpServer())
      .get(`/api/v1/projects/${createdProjectId}`)
      .expect(200);

    expect(readResponse.body as ProjectResponse).toEqual(
      expect.objectContaining({ id: createdProjectId }),
    );

    const updateResponse = await request(app.getHttpServer())
      .patch(`/api/v1/projects/${createdProjectId}`)
      .send({ status: 'ARCHIVED' })
      .expect(200);

    expect(updateResponse.body as ProjectResponse).toEqual(
      expect.objectContaining({ status: 'ARCHIVED' }),
    );

    await request(app.getHttpServer()).delete(`/api/v1/projects/${createdProjectId}`).expect(204);
    createdProjectId = undefined;
  });

  it('rejects invalid or unknown create-project fields with a stable error shape', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/projects')
      .send({ name: '', unexpectedField: true })
      .expect(400);

    expect(response.body).toMatchObject({
      code: 'VALIDATION_FAILED',
      message: 'Request validation failed.',
      path: '/api/v1/projects',
      statusCode: 400,
    });
    expect(response.body).toHaveProperty('requestId');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('rejects oversized names, malformed identifiers, and missing projects', async () => {
    const oversizedNameResponse = await request(app.getHttpServer())
      .post('/api/v1/projects')
      .send({ name: 'a'.repeat(121) })
      .expect(400);

    expect(oversizedNameResponse.body).toMatchObject({
      code: 'VALIDATION_FAILED',
      message: 'Request validation failed.',
      statusCode: 400,
    });
    const oversizedNameError = oversizedNameResponse.body as ValidationErrorResponse;
    expect(oversizedNameError.details).toEqual(
      expect.arrayContaining(['name must be shorter than or equal to 120 characters']),
    );

    await request(app.getHttpServer()).get('/api/v1/projects/not-a-uuid').expect(400);

    const missingProjectResponse = await request(app.getHttpServer())
      .get('/api/v1/projects/11111111-1111-4111-8111-111111111111')
      .expect(404);

    expect(missingProjectResponse.body).toMatchObject({
      code: 'NOT_FOUND',
      message: 'Project not found.',
      statusCode: 404,
    });
  });
});
