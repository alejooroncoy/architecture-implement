import { inject } from "inversify";
import { AUTH_TYPES } from "../infrastructure/container/types";
import type { AuthService } from "../domain/services/AuthService";
import { UserAssembler } from "../interfaces/assemblers/UserAssembler";

export class SignInCase {
    constructor(
        @inject(AUTH_TYPES.AuthService)
        private readonly authService: AuthService
    ) {}

    async execute(email: string, password: string) {
        try {
            const user = await this.authService.login(email, password)
            return UserAssembler.toPrimitive(user)
        } catch (error) {
            throw new Error('Error al iniciar sesión')
        }
    }
}