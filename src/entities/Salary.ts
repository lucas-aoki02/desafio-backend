export interface SalaryProps {
    id: number,
    userId: string,
    amount: number,
    currency: string,
    position: string,
    createdAt: string,
    updatedAt: string
}

export class Salary {

    public id: number
    public userId: string
    public amount: number
    public currency: string
    public position: string
    public createdAt: string
    public updatedAt: string

    constructor(salary: SalaryProps) {
        this.id = salary.id
        this.userId = salary.userId
        this.amount = salary.amount
        this.currency = salary.currency
        this.position = salary.position
        this.createdAt = salary.createdAt
        this.updatedAt = salary.updatedAt
    }

}