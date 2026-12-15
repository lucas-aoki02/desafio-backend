import { SalaryService } from "../services/salary.service.js";
export class SalaryController {
    async updateSalary(req, res) {
        try {
            const id = Number(req.params.id);
            const body = req.body;
            const salary = await new SalaryService().updateSalary(id, body);
            return res.status(200).json(salary);
        }
        catch (error) {
            return res.status(404).json({
                error: console.error(error)
            });
        }
    }
    async getSalary(req, res) {
        try {
            const id = Number(req.params.id);
            const salary = await new SalaryService().getSalary(id);
            return res.status(200).json(salary);
        }
        catch (error) {
            return res.status(404).json({
                error: console.error(error)
            });
        }
    }
    async delSalary(req, res) {
        try {
            const id = Number(req.params.id);
            const salary = await new SalaryService().delSalary(id);
            return res.status(200).json(salary);
        }
        catch (error) {
            return res.status(404).json({
                error: console.error(error)
            });
        }
    }
}
