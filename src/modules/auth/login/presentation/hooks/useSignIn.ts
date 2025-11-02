import { useMutation } from "@tanstack/react-query"
import AuthContainer from "../../infrastructure/container"
import { AUTH_TYPES } from "../../infrastructure/container/types"
import { SignInCase } from "../../application/SignInCase"

export const useSignIn = () => {
    const { mutateAsync: signIn, isPending, data, error } = useMutation({
        mutationKey: ['signIn'],
        mutationFn: ({ email, password }: { email: string, password: string }) => {
            return AuthContainer.get<SignInCase>(AUTH_TYPES.SignInCase).execute(email, password)
        },
    })

    return { signIn, isPending, data, error }
}