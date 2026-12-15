import { UserService } from "../services/user.service.js";
export class UserController {
    async getAllUsers(req, res) {
        try {
            const users = await new UserService().getAllUsers();
            return res.status(200).json(users);
        }
        catch (err) {
            return res.status(404).json({
                error: console.error(err)
            });
        }
    }
    async getUserInfo(req, res) {
        try {
            const id = String(req.params.id);
            console.log(id, " controller");
            const user = await new UserService().getUserInfo(id);
            return res.status(200).json(user).send();
        }
        catch (err) {
            return res.status(404).json({
                error: console.error(err)
            });
        }
    }
    async createUser(req, res) {
        try {
            const body = req.body;
            const user = await new UserService().createUser(body);
            return res.status(200).json(user);
        }
        catch (err) {
            return res.status(500).json({
                error: console.error(err)
            });
        }
    }
    async updateUserEmail(req, res) {
        try {
            const body = req.body;
            const id = String(req.params.id);
            const user = await new UserService().updateUserEmail(id, body);
            return res.status(200).json(user);
        }
        catch (err) {
            return res.status(404).json({
                error: console.error(err)
            });
        }
    }
    async delUser(req, res) {
        try {
            const id = String(req.params.id);
            const user = await new UserService().delUser(id);
            return res.status(200).json(user);
        }
        catch (err) {
            return res.status(404).json({
                error: console.error(err)
            });
        }
    }
}
