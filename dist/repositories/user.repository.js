import "dotenv/config.js";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { cascadeDelete } from "prisma-cascade-delete";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export class UserRepo {
    prisma;
    constructor() {
        this.prisma = new PrismaClient({ adapter });
    }
    async getAllUsers() {
        return await this.prisma.user.findMany({
            take: 10,
            orderBy: { name: "asc" }
        });
    }
    async getUserInfo(id) {
        return await this.prisma.user.findUnique({ where: { id } });
    }
    async createUser(user) {
        return this.prisma.user.create({
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                salary: user.salary ?? 0,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });
    }
    async updateUserEmail(id, body) {
        return await this.prisma.user.update({
            where: { id: id },
            data: {
                email: body.email
            }
        });
    }
    async delUser(id) {
        return cascadeDelete(this.prisma, "User", { id: id });
    }
}
