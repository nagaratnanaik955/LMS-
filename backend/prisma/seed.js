"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    // Create demo user
    const passwordHash = await bcryptjs_1.default.hash('password123', 10);
    const user = await prisma.user.upsert({
        where: { email: 'demo@lms.com' },
        update: {},
        create: {
            email: 'demo@lms.com',
            name: 'Demo User',
            passwordHash,
        },
    });
    console.log(`✅ Created user: ${user.email}`);
    // Create Subject 1: Java Masterclass
    const subject1 = await prisma.subject.upsert({
        where: { id: 1 },
        update: {},
        create: {
            title: 'Java Masterclass',
            description: 'Learn Java from scratch to advanced.',
            thumbnailUrl: '',
            orderIndex: 1,
        },
    });
    // Create Subject 2: Python for Beginners
    const subject2 = await prisma.subject.upsert({
        where: { id: 2 },
        update: {},
        create: {
            title: 'Python for Beginners',
            description: 'Your entry into the world of Python programming.',
            thumbnailUrl: '',
            orderIndex: 2,
        },
    });
    // Create Subject 3: Advanced React
    const subject3 = await prisma.subject.upsert({
        where: { id: 3 },
        update: {},
        create: {
            title: 'Advanced React',
            description: 'Master React, hooks, contexts, and Next.js.',
            thumbnailUrl: '',
            orderIndex: 3,
        },
    });
    // Create Subject 4: Complete HTML Course
    const subject4 = await prisma.subject.upsert({
        where: { id: 4 },
        update: {},
        create: {
            title: 'Complete HTML Course',
            description: 'Build structurally sound web pages from zero.',
            thumbnailUrl: '',
            orderIndex: 4,
        },
    });
    // Create Subject 5: How to Learn AI
    const subject5 = await prisma.subject.upsert({
        where: { id: 5 },
        update: {},
        create: {
            title: 'How to Learn AI',
            description: 'Understand the basics of Artificial Intelligence easily.',
            thumbnailUrl: '',
            orderIndex: 5,
        },
    });
    // Add dummy sections/videos so the course player works
    const s1sec1 = await prisma.section.upsert({
        where: { id: 1 },
        update: {},
        create: { subjectId: subject1.id, title: 'Introduction', orderIndex: 1 },
    });
    await prisma.video.upsert({
        where: { id: 1 },
        update: {},
        create: { id: 1, sectionId: s1sec1.id, subjectId: subject1.id, title: 'Welcome to Java', description: 'Intro to Java', youtubeUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk', durationSeconds: 300, orderIndex: 1 }
    });
    console.log('✅ Seeding complete!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map