import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required before seed data can be created.');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

const ids = {
  john: '00000000-0000-0000-0000-000000000001',
  alex: '00000000-0000-0000-0000-000000000002',
  sara: '00000000-0000-0000-0000-000000000003',
  ecommerce: '10000000-0000-0000-0000-000000000001',
  mobile: '10000000-0000-0000-0000-000000000002',
  loginTask: '20000000-0000-0000-0000-000000000001',
  productTask: '20000000-0000-0000-0000-000000000002',
  schemaTask: '20000000-0000-0000-0000-000000000003',
};

async function main() {
  const [john, alex, sara] = await prisma.$transaction([
    prisma.user.upsert({
      where: { email: 'john@example.com' },
      update: { id: ids.john, name: 'John', systemRole: 'USER' },
      create: {
        id: ids.john,
        name: 'John',
        email: 'john@example.com',
        passwordHash: 'not-used-until-the-authentication-phase',
      },
    }),
    prisma.user.upsert({
      where: { email: 'alex@example.com' },
      update: { id: ids.alex, name: 'Alex', systemRole: 'USER' },
      create: {
        id: ids.alex,
        name: 'Alex',
        email: 'alex@example.com',
        passwordHash: 'not-used-until-the-authentication-phase',
      },
    }),
    prisma.user.upsert({
      where: { email: 'sara@example.com' },
      update: { id: ids.sara, name: 'Sara', systemRole: 'USER' },
      create: {
        id: ids.sara,
        name: 'Sara',
        email: 'sara@example.com',
        passwordHash: 'not-used-until-the-authentication-phase',
      },
    }),
  ]);

  const [ecommerce, mobile] = await prisma.$transaction([
    prisma.project.upsert({
      where: { id: ids.ecommerce },
      update: {
        name: 'E-commerce Website',
        description: 'A seeded project used to learn full-stack workflows.',
        createdById: john.id,
      },
      create: {
        id: ids.ecommerce,
        name: 'E-commerce Website',
        description: 'A seeded project used to learn full-stack workflows.',
        createdById: john.id,
      },
    }),
    prisma.project.upsert({
      where: { id: ids.mobile },
      update: {
        name: 'Mobile Application',
        description: 'A second project that makes lists and dashboard counts realistic.',
        createdById: john.id,
      },
      create: {
        id: ids.mobile,
        name: 'Mobile Application',
        description: 'A second project that makes lists and dashboard counts realistic.',
        createdById: john.id,
      },
    }),
  ]);

  await prisma.$transaction([
    prisma.projectMember.upsert({
      where: { projectId_userId: { projectId: ecommerce.id, userId: john.id } },
      update: { role: 'OWNER' },
      create: { projectId: ecommerce.id, userId: john.id, role: 'OWNER' },
    }),
    prisma.projectMember.upsert({
      where: { projectId_userId: { projectId: ecommerce.id, userId: alex.id } },
      update: { role: 'MEMBER' },
      create: { projectId: ecommerce.id, userId: alex.id, role: 'MEMBER' },
    }),
    prisma.projectMember.upsert({
      where: { projectId_userId: { projectId: ecommerce.id, userId: sara.id } },
      update: { role: 'MANAGER' },
      create: { projectId: ecommerce.id, userId: sara.id, role: 'MANAGER' },
    }),
    prisma.projectMember.upsert({
      where: { projectId_userId: { projectId: mobile.id, userId: john.id } },
      update: { role: 'OWNER' },
      create: { projectId: mobile.id, userId: john.id, role: 'OWNER' },
    }),
  ]);

  await prisma.$transaction([
    prisma.task.upsert({
      where: { id: ids.loginTask },
      update: {
        title: 'Create login page',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: new Date('2026-08-15'),
        assigneeId: alex.id,
      },
      create: {
        id: ids.loginTask,
        title: 'Create login page',
        description: 'Implement the email and password sign-in screen.',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: new Date('2026-08-15'),
        projectId: ecommerce.id,
        assigneeId: alex.id,
        createdById: john.id,
      },
    }),
    prisma.task.upsert({
      where: { id: ids.productTask },
      update: {
        title: 'Design product page',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: new Date('2026-08-20'),
        assigneeId: sara.id,
      },
      create: {
        id: ids.productTask,
        title: 'Design product page',
        description: 'Create the responsive product details page design.',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: new Date('2026-08-20'),
        projectId: ecommerce.id,
        assigneeId: sara.id,
        createdById: john.id,
      },
    }),
    prisma.task.upsert({
      where: { id: ids.schemaTask },
      update: {
        title: 'Create database schema',
        status: 'DONE',
        priority: 'URGENT',
        dueDate: new Date('2026-08-10'),
        assigneeId: alex.id,
      },
      create: {
        id: ids.schemaTask,
        title: 'Create database schema',
        description: 'Create the first migration and seed database records.',
        status: 'DONE',
        priority: 'URGENT',
        dueDate: new Date('2026-08-10'),
        projectId: ecommerce.id,
        assigneeId: alex.id,
        createdById: john.id,
      },
    }),
  ]);

  await prisma.comment.upsert({
    where: { id: '30000000-0000-0000-0000-000000000001' },
    update: { content: 'I finished the first login form layout.', authorId: alex.id },
    create: {
      id: '30000000-0000-0000-0000-000000000001',
      content: 'I finished the first login form layout.',
      taskId: ids.loginTask,
      authorId: alex.id,
    },
  });
}

main()
  .then(() => {
    console.log('Seed data created or updated successfully.');
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
