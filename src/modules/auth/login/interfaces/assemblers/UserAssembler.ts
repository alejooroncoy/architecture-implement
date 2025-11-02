import { User } from "../../domain/entities/User";
import type { UserPrimitive } from "../types/User";

export class UserAssembler {
    static toDomain(user: UserPrimitive): User {
        return User.create(user)
    }

    static toPrimitive(user: User): UserPrimitive {
        return {
            id: user.id,
            email: user.email,
        }
    }
}