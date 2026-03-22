const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with JS...');

  const passwordHash = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'demo@lms.com' },
    update: {},
    create: { email: 'demo@lms.com', name: 'Demo User', passwordHash },
  });

  const subjects = [
    { id: 1, title: 'Java Masterclass', description: 'Learn Java from scratch to advanced.' },
    { id: 2, title: 'Python for Beginners', description: 'Your entry into the world of Python programming.' },
    { id: 3, title: 'Advanced React', description: 'Master React, hooks, contexts, and Next.js.' },
    { id: 4, title: 'Complete HTML Course', description: 'Build structurally sound web pages from zero.' },
    { id: 5, title: 'How to Learn AI', description: 'Understand the basics of Artificial Intelligence easily.' },
  ];

  for (const s of subjects) {
    await prisma.subject.upsert({
      where: { id: s.id },
      update: {},
      create: { ...s, thumbnailUrl: '', orderIndex: s.id },
    });
  }

  // add sections
  const sec = await prisma.section.upsert({
    where: { id: 1 },
    update: {},
    create: { subjectId: 1, title: 'Introduction', orderIndex: 1 },
  });

  await prisma.video.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, sectionId: sec.id, subjectId: 1, title: 'Welcome to Java', youtubeUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk' }
  });

  console.log('Seeding JavaScript complete!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
