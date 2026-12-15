export class Salary {
    id;
    userId;
    amount;
    currency;
    position;
    createdAt;
    updatedAt;
    constructor(salary) {
        this.id = salary.id;
        this.userId = salary.userId;
        this.amount = salary.amount;
        this.currency = salary.currency;
        this.position = salary.position;
        this.createdAt = salary.createdAt;
        this.updatedAt = salary.updatedAt;
    }
}
