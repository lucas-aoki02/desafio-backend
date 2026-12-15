import type { Role } from "../generated/prisma/client.ts"

export interface UserProps {
    id: string,
    name: string,
    email: string,
    role: Role,
    salary: number | undefined,
    createdAt: string,
    updatedAt: string
}

export class User {

    public id: string
    public name: string
    public email: string
    public role: Role
    public salary: number | undefined
    public createdAt: string
    public updatedAt: string

    constructor(props: UserProps) {
        this.id = props.id
        this.name = props.name
        this.email = props.email
        this.role = props.role
        this.salary = props.salary ?? undefined
        this.createdAt = props.createdAt
        this.updatedAt = props.updatedAt
    }
}

