import type { Request, Response } from "express"
import { UserService } from "../services/user.service.ts"

export class UserController {

    async getAllUsers(req: Request, res: Response): Promise<Response> {
        try {
            const users = await new UserService().getAllUsers()
            return res.status(200).json(users)
        } catch (err) {
            return res.status(404).json({
                error: console.error(err)
            })
        }
    }

    async getUserInfo(req: Request, res: Response): Promise<Response> {
        try {
            const id = String(req.params.id)
            console.log(id, " controller")
            const user = await new UserService().getUserInfo(id)
            return res.status(200).json(user).send()
        } catch (err) {
            return res.status(404).json({
                error: console.error(err)
            })
        }
    }

    async createUser(req: Request, res: Response): Promise<Response> {
        try {
            const body = req.body
            const user = await new UserService().createUser(body)
            return res.status(200).json(user)
        } catch (err) {
            return res.status(500).json({
                error: console.error(err)
            })
        }
    }

    async updateUserEmail(req: Request, res: Response): Promise<Response> {
        try {
            const body = req.body
            const id = String(req.params.id)
            const user = await new UserService().updateUserEmail(id, body)
            return res.status(200).json(user)
        } catch (err) {
            return res.status(404).json({
                error: console.error(err)
            })
        }
    }

    async delUser(req: Request, res: Response): Promise<Response> {
        try {
            const id = String(req.params.id)
            const user = await new UserService().delUser(id)
            return res.status(200).json(user)
        } catch (err) {
            return res.status(404).json({
                error: console.error(err)
            })
        }
    }
}