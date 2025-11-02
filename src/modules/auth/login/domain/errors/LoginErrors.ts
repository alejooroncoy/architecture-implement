import { AxiosError } from 'axios'

export class LoginErrors extends Error {
    constructor(message: string) {
        super(message)
        this.name = 'LoginErrors'
    }

    static fromAxiosError(error: AxiosError) {
        if (error.response?.status === 401) {
            return new LoginErrors('Credenciales incorrectas')
        }

        return new LoginErrors('Error al iniciar sesión')
    }

    static fromUnknownError(error: unknown) {
        if (error instanceof Error) {
            return new LoginErrors(error.message)
        }

        return new LoginErrors('Error desconocido')
    }
}