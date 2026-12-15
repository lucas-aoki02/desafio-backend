import { UserRepo } from "../repositories/user.repository.js";
export class UserService {
    async getAllUsers() {
        const users = await new UserRepo().getAllUsers();
        if (!users) {
            throw new Error("Nenhum usuário encontrado");
        }
        return users;
    }
    async getUserInfo(id) {
        const detail = await new UserRepo().getUserInfo(id);
        if (!detail) {
            throw new Error("Esse usuário não existe");
        }
        return detail;
    }
    async createUser(body) {
        const user = await new UserRepo().createUser(body);
        if (!user.email) {
            throw new Error("Email vazio");
        }
        return user;
    }
    async updateUserEmail(id, body) {
        const user = await new UserRepo().updateUserEmail(id, body);
        if (!user.id) {
            throw new Error("Falha no upload: Usuário sem Id");
        }
        return user;
    }
    async delUser(id) {
        const user = await new UserRepo().delUser(id);
        return user;
    }
}
