import type { Request, Response } from "express"
import { SalaryService } from "../services/salary.service.ts"

export class SalaryController {

    async updateSalary(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id)
            const body = req.body
            const salary = await new SalaryService().updateSalary(id, body)
            return res.status(200).json(salary)
        } catch (error) {
            return res.status(404).json({
                error: console.error(error)
            })
        }
    }

    async getSalary(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id)
            const salary = await new SalaryService().getSalary(id)
            return res.status(200).json(salary)
        } catch (error) {
            return res.status(404).json({
                error: console.error(error)
            })
        }
    } 

    async delSalary(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id)
            const salary = await new SalaryService().delSalary(id)
            return res.status(200).json(salary)
        } catch (error) {
            return res.status(404).json({
                error: console.error(error)
            })
        }
    }

}