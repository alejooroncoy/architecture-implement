import axios, { AxiosError } from 'axios'
import { LoginErrors } from '../../domain/errors/LoginErrors'
import type { AuthService } from '../../domain/services/AuthService'

class HttpAuthService implements AuthService {
    private readonly apiUrl = import.meta.env.VITE_API_URL

    async login(email: string, password: string) {
        try {
            const response = await axios.post(`${this.apiUrl}/v1/auth/login`, { email, password })
            return response.data
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                throw LoginErrors.fromAxiosError(error)
            }
            
            throw LoginErrors.fromUnknownError(error)
        }
    }
}

export default HttpAuthService;