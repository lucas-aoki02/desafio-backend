export class User {
    id;
    name;
    email;
    role;
    salary;
    createdAt;
    updatedAt;
    constructor(props) {
        this.id = props.id;
        this.name = props.name;
        this.email = props.email;
        this.role = props.role;
        this.salary = props.salary ?? undefined;
        this.createdAt = props.createdAt;
        this.updatedAt = props.updatedAt;
    }
}
