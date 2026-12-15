import "dotenv/config.js"
import { PrismaClient } from "../generated/prisma/client.ts"
import { PrismaPg } from "@prisma/adapter-pg"
import { Salary } from "../entities/Salary.ts"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export class SalaryRepo {

    private prisma: PrismaClient

    constructor() {
        this.prisma = new PrismaClient({ adapter })
    }

    public async getSalary(id: number) {
        return await this.prisma.salary.findUnique({ where: {id} })
    }

    public async updateSalary(id: number, body: Salary) {
        return await this.prisma.salary.update({
            where: {id: id},
            data: {
                amount: body.amount
            }
        })
    }

    public async delSalary(id: number) {
        return await this.prisma.salary.delete({ where: {id} })
    }

}