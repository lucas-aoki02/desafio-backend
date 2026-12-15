import "dotenv/config.js"
import { User } from "../entities/User.ts"
import { PrismaClient } from "../generated/prisma/client.ts"
import { PrismaPg } from "@prisma/adapter-pg"
import type { UserModel } from "../generated/prisma/models/User.ts"
import type { SalaryModel } from "../generated/prisma/models/Salary.ts"
import { cascadeDelete } from "prisma-cascade-delete";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export class UserRepo {

    private prisma: PrismaClient

    constructor() {
        this.prisma = new PrismaClient({ adapter })
    }

    public async getAllUsers(): Promise<UserModel[]> {
        return await this.prisma.user.findMany({
            take: 10,
            orderBy: { name: "asc" }
        })
    }

    public async getUserInfo(id: string) {
        return await this.prisma.user.findUnique({ where: {id} })
    }

    public async createUser(user: User) {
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
        })
    }

    public async updateUserEmail(id: string, body: User) {
        return await this.prisma.user.update({
            where: {id: id},
            data: {  
                email: body.email
            }
        })
    }

    public async delUser(id: string) {
        return await this.prisma.user.delete({ where: {id} })
    }
}