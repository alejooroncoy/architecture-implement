import type { UserPrimitive } from "../../interfaces/types/User"

export class User {
    public readonly id: string
    public readonly email: string
    private readonly password: string

    constructor({
        id,
        email,
        password,
    }: {
        id: string,
        email: string,
        password: string,
    }) {
        this.id = id
        this.email = email
        this.password = password
    }

    static create(user: UserPrimitive) {
        return new User({
            id: user.id,
            email: user.email,
            password: user.password ?? '',
        })
    }

    toPrimitive(): UserPrimitive {
        return {
            id: this.id,
            email: this.email,
            password: this.password,
        }
    }
}