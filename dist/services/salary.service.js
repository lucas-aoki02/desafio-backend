import { SalaryRepo } from "../repositories/salary.repository.js";
export class SalaryService {
    async getSalary(id) {
        const salary = await new SalaryRepo().getSalary(id);
        if (!salary) {
            throw new Error("Salário não encontrado");
        }
        return salary;
    }
    async updateSalary(id, body) {
        const salary = await new SalaryRepo().updateSalary(id, body);
        if (salary < 0) {
            throw new Error("Insira um salário maior que 0");
        }
        return salary;
    }
    async delSalary(id) {
        const salary = await new SalaryRepo().delSalary(id);
        if (!salary.id) {
            throw new Error("Falha na exclusão: informe o id do usuário");
        }
        return salary;
    }
}
