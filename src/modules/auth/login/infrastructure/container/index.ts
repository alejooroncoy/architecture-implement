import { Container } from "inversify"
import { SignInCase } from "../../application/SignInCase"
import { AUTH_TYPES } from "./types"
import HttpAuthService from "../services/HttpAuthService"

const AuthContainer = new Container()

AuthContainer.bind(AUTH_TYPES.AuthService).to(HttpAuthService)
AuthContainer.bind(AUTH_TYPES.SignInCase).to(SignInCase)

export default AuthContainer