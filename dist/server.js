// server.ts
import dotenv from "dotenv";

// app.ts
import express from "express";

// src/routes/index.ts
import { Router as Router2 } from "express";

// src/routes/user.routes.ts
import Router from "express";

// src/repositories/user.repository.ts
import "dotenv/config.js";

// generated/prisma/client.ts
import "process";
import * as path from "path";
import { fileURLToPath } from "url";
import "@prisma/client/runtime/client";

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "postgresql",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nenum Role {\n  USER\n  ADMIN\n}\n\nmodel User {\n  id        String      @id @default(uuid())\n  name      String\n  email     String      @unique\n  role      Role\n  createdAt DateTime    @default(now())\n  updatedAt DateTime    @updatedAt\n  salary    Decimal\n  salary_fk Salary[] // 1:n -> Um usu\xE1rio pode mudar de sal\xE1rio\n  historico Historico[] // 1:n -> O hist\xF3rico cont\xE9m toda a gradua\xE7\xE3o de sal\xE1rios do usuario\n}\n\nmodel Salary {\n  id        Int        @id @default(autoincrement())\n  amount    Decimal\n  currency  String\n  position  String\n  createdAt DateTime   @default(now())\n  updatedAt DateTime   @updatedAt\n  historico Historico? // 1:1 Cada sal\xE1rio ter\xE1 seu registro no historico\n  userId    String\n  user      User       @relation(fields: [userId], references: [id])\n}\n\nmodel Historico {\n  id            Int       @id @default(autoincrement())\n  salaryId      Int       @unique\n  userId        String\n  salary        Salary    @relation(fields: [salaryId], references: [id])\n  user          User      @relation(fields: [userId], references: [id])\n  amount        Decimal\n  currency      String\n  position      String\n  effectiveFrom DateTime?\n  effectiveTo   DateTime?\n  isCurrent     Boolean\n  createdAt     DateTime  @default(now())\n  updatedAt     DateTime  @updatedAt\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"Role"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"salary","kind":"scalar","type":"Decimal"},{"name":"salary_fk","kind":"object","type":"Salary","relationName":"SalaryToUser"},{"name":"historico","kind":"object","type":"Historico","relationName":"HistoricoToUser"}],"dbName":null,"schema":null},"Salary":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"position","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"historico","kind":"object","type":"Historico","relationName":"HistoricoToSalary"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"SalaryToUser"}],"dbName":null,"schema":null},"Historico":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"salaryId","kind":"scalar","type":"Int"},{"name":"userId","kind":"scalar","type":"String"},{"name":"salary","kind":"object","type":"Salary","relationName":"HistoricoToSalary"},{"name":"user","kind":"object","type":"User","relationName":"HistoricoToUser"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"position","kind":"scalar","type":"String"},{"name":"effectiveFrom","kind":"scalar","type":"DateTime"},{"name":"effectiveTo","kind":"scalar","type":"DateTime"},{"name":"isCurrent","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","salary","user","historico","salary_fk","_count","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_avg","_sum","_min","_max","User.groupBy","User.aggregate","Salary.findUnique","Salary.findUniqueOrThrow","Salary.findFirst","Salary.findFirstOrThrow","Salary.findMany","Salary.createOne","Salary.createMany","Salary.createManyAndReturn","Salary.updateOne","Salary.updateMany","Salary.updateManyAndReturn","Salary.upsertOne","Salary.deleteOne","Salary.deleteMany","Salary.groupBy","Salary.aggregate","Historico.findUnique","Historico.findUniqueOrThrow","Historico.findFirst","Historico.findFirstOrThrow","Historico.findMany","Historico.createOne","Historico.createMany","Historico.createManyAndReturn","Historico.updateOne","Historico.updateMany","Historico.updateManyAndReturn","Historico.upsertOne","Historico.deleteOne","Historico.deleteMany","Historico.groupBy","Historico.aggregate","AND","OR","NOT","id","salaryId","userId","amount","currency","position","effectiveFrom","effectiveTo","isCurrent","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","name","email","Role","role","every","some","none","is","isNot","connectOrCreate","upsert","disconnect","delete","connect","createMany","set","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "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-AzQ_AzVBAzZDBTdEGDhGAzlIBTpJGTtKAzxLAz1MBT5PGj9QIA"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/repositories/user.repository.ts
import { PrismaPg } from "@prisma/adapter-pg";
var adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
var UserRepo = class {
  prisma;
  constructor() {
    this.prisma = new PrismaClient({ adapter });
  }
  async getAllUsers() {
    return await this.prisma.user.findMany({
      take: 10,
      orderBy: { name: "asc" }
    });
  }
  async getUserInfo(id) {
    return await this.prisma.user.findUnique({ where: { id } });
  }
  async createUser(user) {
    return this.prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        salary: user.salary ?? 0,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  }
  async setUser(id, body) {
    return await this.prisma.user.update({
      where: { id },
      data: {
        name: body.name ?? null,
        email: body.email ?? null,
        role: body.role ?? null,
        updatedAt: body.updatedAt
      }
    });
  }
  async delUser(id) {
    return await this.prisma.user.delete({
      where: { id }
    });
  }
};

// src/services/user.service.ts
var UserService = class {
  constructor(userRepo2) {
    this.userRepo = userRepo2;
  }
  userRepo;
  async getAllUsers() {
    const users = await this.userRepo.getAllUsers();
    if (!users) {
      throw new Error("Nenhum usu\xE1rio encontrado");
    }
    return users;
  }
  async getUserInfo(id) {
    const detail = await this.userRepo.getUserInfo(id);
    if (!detail) {
      throw new Error("Esse usu\xE1rio n\xE3o existe");
    }
    return detail;
  }
  async createUser(body) {
    const user = await this.userRepo.createUser(body);
    if (!user.email) {
      throw new Error("Email vazio");
    }
    return user;
  }
  async setUser(id, body) {
    const user = await this.userRepo.setUser(id, body);
    if (!user.id) {
      throw new Error("Falha no upload: Usu\xE1rio sem Id");
    }
    return user;
  }
  async delUser(id) {
    const user = await this.userRepo.delUser(id);
    if (!user.id) {
      throw new Error("Falha na exclus\xE3o: Usu\xE1rio sem Id");
    }
    return user;
  }
};

// src/controllers/user.controller.ts
var UserController = class {
  constructor(userService2) {
    this.userService = userService2;
  }
  userService;
  async getAllUsers(req, res) {
    try {
      const users = await this.userService.getAllUsers();
      return res.status(200).json(users).send();
    } catch (err) {
      return res.status(404).json({
        error: console.error(err)
      });
    }
  }
  async getUserInfo(req, res) {
    try {
      const id = req.params.id;
      const user = await this.userService.getUserInfo(id);
      return res.status(200).json(user).send();
    } catch (err) {
      return res.status(404).json({
        error: console.error(err)
      });
    }
  }
  async createUser(req, res) {
    try {
      const body = req.body;
      const user = await this.userService.createUser(body);
      return res.status(200).json(user);
    } catch (err) {
      return res.status(500).json({
        error: console.error(err)
      });
    }
  }
  async setUser(req, res) {
    try {
      const body = req.body;
      const id = req.params.id;
      const user = await this.userService.setUser(id, body);
      return res.status(200).json(user);
    } catch (err) {
      return res.status(404).json({
        error: console.error(err)
      });
    }
  }
  async delUser(req, res) {
    try {
      const id = req.params.id;
      const user = await this.userService.delUser(id);
      return res.status(200).json(user);
    } catch (err) {
      return res.status(404).json({
        error: console.error(err)
      });
    }
  }
};

// src/repositories/salary.repository.ts
import "dotenv/config.js";
import { PrismaPg as PrismaPg2 } from "@prisma/adapter-pg";
var adapter2 = new PrismaPg2({ connectionString: process.env.DATABASE_URL });
var SalaryRepo = class {
  prisma;
  constructor() {
    this.prisma = new PrismaClient({ adapter: adapter2 });
  }
  async getSalary(id) {
    return await this.prisma.salary.findUnique({ where: { id } });
  }
  async setSalary(id, body) {
    return await this.prisma.salary.update({
      where: { id },
      data: {
        amount: body.amount,
        updatedAt: body.updatedAt
      }
    });
  }
  async delSalary(id) {
    return await this.prisma.salary.delete({ where: { id } });
  }
};

// src/services/salary.service.ts
var SalaryService = class {
  constructor(salaryRepo2) {
    this.salaryRepo = salaryRepo2;
  }
  salaryRepo;
  async getSalary(id) {
    const salary = await this.salaryRepo.getSalary(id);
    if (!salary) {
      throw new Error("Sal\xE1rio n\xE3o encontrado");
    }
    return salary;
  }
  async setSalary(id, body) {
    const salary = await this.salaryRepo.setSalary(id, body);
    if (salary.amount) {
      throw new Error("Insira um sal\xE1rio maior que 0");
    }
    return salary;
  }
  async delSalary(id) {
    const salary = await this.salaryRepo.delSalary(id);
    if (!salary.id) {
      throw new Error("Falha na exclus\xE3o: sal\xE1rio sem Id");
    }
    return salary;
  }
};

// src/controllers/salary.controller.ts
var SalaryController = class {
  constructor(salaryService2) {
    this.salaryService = salaryService2;
  }
  salaryService;
  async setSalary(req, res) {
    try {
      const id = req.params.id;
      const body = req.body;
      const salary = await this.salaryService.setSalary(id, body);
      return res.status(200).json(salary);
    } catch (error) {
      return res.status(404).json({
        error: console.error(error)
      });
    }
  }
  async getSalary(req, res) {
    try {
      const id = req.params.id;
      const salary = await this.salaryService.getSalary(id);
      return res.status(200).json(salary);
    } catch (error) {
      return res.status(404).json({
        error: console.error(error)
      });
    }
  }
  async delSalary(req, res) {
    try {
      const id = req.params.id;
      const salary = await this.salaryService.delSalary(id);
      return res.status(200).json(salary);
    } catch (error) {
      return res.status(404).json({
        error: console.error(error)
      });
    }
  }
};

// src/routes/user.routes.ts
var router = Router();
var userRepo = new UserRepo();
var salaryRepo = new SalaryRepo();
var userService = new UserService(userRepo);
var salaryService = new SalaryService(salaryRepo);
var userController = new UserController(userService);
var salaryController = new SalaryController(salaryService);
router.get("/users", userController.getAllUsers.bind(userController));
router.get("/:id", userController.getUserInfo.bind(userController));
router.post("/", userController.createUser.bind(userController));
router.put("/:id", userController.setUser.bind(userController));
router.delete("/:id", userController.delUser.bind(userController));
router.put("/salary/:id", salaryController.setSalary.bind(salaryController));
router.get("/salary/:id", salaryController.getSalary.bind(salaryController));
router.delete("/salary/:id", salaryController.delSalary.bind(salaryController));
var user_routes_default = router;

// src/routes/index.ts
var router2 = Router2();
router2.use("/users", user_routes_default);
var routes_default = router2;

// app.ts
var app = express();
app.use(express.json());
app.use("/api", () => {
  console.log("teste api");
}, routes_default);
app.use("/health", (req, res, next) => {
  res.send("Rotas funcionando");
});
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Algo deu errado!"
  });
});
var app_default = app;

// server.ts
dotenv.config();
var PORT = parseInt(`${process.env.PORT || 3e3}`);
app_default.listen(PORT, () => {
  console.log(`Servidor ouvindo no endere\xE7o ${PORT}`);
});
