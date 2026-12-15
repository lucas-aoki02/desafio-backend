import "dotenv/config.js";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export class SalaryRepo {
    prisma;
    constructor() {
        this.prisma = new PrismaClient({ adapter });
    }
    async getSalary(id) {
        return await this.prisma.salary.findUnique({ where: { id } });
    }
    async updateSalary(id, body) {
        return await this.prisma.salary.update({
            where: { id: id },
            data: {
                amount: body.amount
            }
        });
    }
    async delSalary(id) {
        return await this.prisma.salary.delete({ where: { id } });
    }
}
