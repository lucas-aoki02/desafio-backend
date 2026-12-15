import { UserRepo } from "../repositories/user.repository.ts"
import { User } from "../entities/User.ts"
import type { UserModel } from "../generated/prisma/models/User.ts"

export class UserService {

    async getAllUsers(): Promise<UserModel[]> {
        const users = await new UserRepo().getAllUsers()

        if(!users) {
            throw new Error("Nenhum usuário encontrado")
        }

        return users
    }

    async getUserInfo(id: string): Promise<UserModel> {
        const detail = await new UserRepo().getUserInfo(id)

        if(!detail) {
            throw new Error("Esse usuário não existe")
        }

        return detail

    }

    async createUser(body: User): Promise<UserModel>{
        const user = await new UserRepo().createUser(body)

        if(!user.email) {
            throw new Error("Email vazio")
        }

        return user
    }

    async updateUserEmail(id: string, body: User): Promise<UserModel> {
        const user = await new UserRepo().updateUserEmail(id, body)

        if(!user.id) {
            throw new Error("Falha no upload: Usuário sem Id")
        }

        return user

    }

    async delUser(id: string): Promise<UserModel> {
        const user = await new UserRepo().delUser(id)
        return user
    }
}