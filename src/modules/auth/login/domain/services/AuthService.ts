import type { User } from "../entities/User";

export interface AuthService {
    login(email: string, password: string): Promise<User>
}