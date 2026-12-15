import { SalaryRepo } from "../repositories/salary.repository.ts"
import { Salary } from "../entities/Salary.ts"
import type { SalaryModel } from "../generated/prisma/models/Salary.ts"

export class SalaryService {

    async getSalary(id: number): Promise<SalaryModel> {
        const salary = await new SalaryRepo().getSalary(id)

        if(!salary) {
            throw new Error("Salário não encontrado")
        }

        return salary

    }

    async updateSalary(id: number, body: Salary): Promise<SalaryModel> {
        const salary = await new SalaryRepo().updateSalary(id, body)

        if(salary < 0) {
            throw new Error("Insira um salário maior que 0")
        }

        return salary

    }

    async delSalary(id: number): Promise<SalaryModel> {
        const salary = await new SalaryRepo().delSalary(id)

        if(!salary.id) {
            throw new Error("Falha na exclusão: informe o id do usuário")
        }

        return salary

    }

}