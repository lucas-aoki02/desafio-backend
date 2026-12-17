# Desafio Backend

**Stack Mínima do Projeto**
- Node.js
- Typescript
- Prisma 7 ORM
- PostgreSQL
- Express

## Comandos e rotas API


| Comando | Método HTTP | Rota API | Entidade | Descrição
| :--- | --- | --- | --- |---: |
| `getAllUsers()` | `GET` |  `/api/users` | User | Consulta todos os usuários com paginação de 10 registros e ordenação crescente. |
| `getUserInfo()` | `GET` | `/api/users/:id` | User | Filtra a consulta de um usuário pelo seu ID. |
| `createUser()` | `POST` | `/api/users` | User | Registra um novo usuário. |
| `updateUserEmail()` | `PUT` | `/api/users/:id` | User | Modifica o email de um usuário pelo seu ID. |
| `delUser()` | `DELETE` | `/api/users/:id` | User | Exclui um usuário pelo seu ID. Todos os salários associados ao ID são excluídos em cascata. |
| `getSalary()` | `GET` | `/api/:id/salary` | Salary | Filtra a consulta de um salário pelo seu ID. |
| `updateSalary()` | `PUT` | `/api/:id/salary` | Salary | Modifica o salário pelo seu ID. |
| `delSalary()` | `DELETE` | `/api/:id/salary` | Salary | Exclui um salário pelo seu ID. |

## Estrutura Principal do Projeto

```

desafio-backend ____ `app.ts`
               |____ `server.ts`     // Execução do servidor backend
               |____ `package.json`
               |____ `tsconfig.json`
               |____ `prisma7.config.ts`
               |____ `.env`
               |____ `.gitignore`
               |____ /dist   // execução dos scripts typescript compilados em javascript
               |____ /docs
               |____ /lib
               |        |____ `prisma.ts`     // Backend do Prisma
               |____ /prisma
               |         |____ `schema.prisma`   // Modelagem relacional do banco de dados postgreSQL
               |         |____ /migrations     // Histórico e scripts SQL das queries de DDL do Prisma
               |____ /src
                        |____ /controllers
                        |            |____ `user.controller.ts`
                        |            |____ `salary.controller.ts`
                        |____ /services
                        |           |____ `user.service.ts`
                        |           |____ `salary.service.ts`
                        |____ /repositories
                        |            |____ `user.repository.ts`
                        |            |____ `salary.repository.ts`
                        |____ /entities
                        |           |____ `User.ts`
                        |           |____ `Salary.ts`
                        |____ /routes
                        |          |____ `index.ts`
                        |          |____ `user.routes.ts`
                        |____ /generated   // Acesso aos models e PrismaClient

```
