"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var bcryptjs_1 = require("bcryptjs");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var passwordHash, user, subject1, subject2, subject3, subject4, subject5, s1sec1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('🌱 Seeding database...');
                    return [4 /*yield*/, bcryptjs_1.default.hash('password123', 10)];
                case 1:
                    passwordHash = _a.sent();
                    return [4 /*yield*/, prisma.user.upsert({
                            where: { email: 'demo@lms.com' },
                            update: {},
                            create: {
                                email: 'demo@lms.com',
                                name: 'Demo User',
                                passwordHash: passwordHash,
                            },
                        })];
                case 2:
                    user = _a.sent();
                    console.log("\u2705 Created user: ".concat(user.email));
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { id: 1 },
                            update: {},
                            create: {
                                title: 'Java Masterclass',
                                description: 'Learn Java from scratch to advanced.',
                                thumbnailUrl: '',
                                orderIndex: 1,
                            },
                        })];
                case 3:
                    subject1 = _a.sent();
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { id: 2 },
                            update: {},
                            create: {
                                title: 'Python for Beginners',
                                description: 'Your entry into the world of Python programming.',
                                thumbnailUrl: '',
                                orderIndex: 2,
                            },
                        })];
                case 4:
                    subject2 = _a.sent();
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { id: 3 },
                            update: {},
                            create: {
                                title: 'Advanced React',
                                description: 'Master React, hooks, contexts, and Next.js.',
                                thumbnailUrl: '',
                                orderIndex: 3,
                            },
                        })];
                case 5:
                    subject3 = _a.sent();
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { id: 4 },
                            update: {},
                            create: {
                                title: 'Complete HTML Course',
                                description: 'Build structurally sound web pages from zero.',
                                thumbnailUrl: '',
                                orderIndex: 4,
                            },
                        })];
                case 6:
                    subject4 = _a.sent();
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { id: 5 },
                            update: {},
                            create: {
                                title: 'How to Learn AI',
                                description: 'Understand the basics of Artificial Intelligence easily.',
                                thumbnailUrl: '',
                                orderIndex: 5,
                            },
                        })];
                case 7:
                    subject5 = _a.sent();
                    return [4 /*yield*/, prisma.section.upsert({
                            where: { id: 1 },
                            update: {},
                            create: { subjectId: subject1.id, title: 'Introduction', orderIndex: 1 },
                        })];
                case 8:
                    s1sec1 = _a.sent();
                    return [4 /*yield*/, prisma.video.upsert({
                            where: { id: 1 },
                            update: {},
                            create: { id: 1, sectionId: s1sec1.id, subjectId: subject1.id, title: 'Welcome to Java', description: 'Intro to Java', youtubeUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk', durationSeconds: 300, orderIndex: 1 }
                        })];
                case 9:
                    _a.sent();
                    console.log('✅ Seeding complete!');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error(e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
