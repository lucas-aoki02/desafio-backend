import Router from "express"
import { UserController } from "../controllers/user.controller.ts"
import { SalaryController } from "../controllers/salary.controller.ts"


const router = Router()


router.get("/users/:id", new UserController().getUserInfo)
router.get("/users", new UserController().getAllUsers)
router.post("/users", new UserController().createUser)
router.put("/users/:id", new UserController().updateUserEmail)
router.delete("/users/:id", new UserController().delUser)
router.put("/:id/salary", new SalaryController().updateSalary)
router.get("/:id/salary", new SalaryController().getSalary)
router.delete("/:id/salary", new SalaryController().delSalary)

export default router;