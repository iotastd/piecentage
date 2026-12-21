import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field } from "@components";
import { ApiClientError } from "@services";
import { AuthForm } from "../../components";
import { useLogin } from "../../hooks";
import { loginSchema } from "../../schemas";
import type { LoginForm } from "../../schemas";
import { safeNext } from "../../utils";

export function AuthLoginPage(){
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const login = useLogin();
    const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

    useEffect(() => {
        document.title = "Piecentage - Sign in";
    }, []);

    const message = login.error instanceof ApiClientError
        ? (login.error.status === 429 ? "Too many attempts. Try again in a little while." : login.error.message)
        : login.error ? "Could not reach the server" : null;

    return(
        <main id="page-auth-login" className="page">
            <AuthForm
                title="Sign in"
                submitLabel="Sign in"
                pending={login.isPending}
                error={message}
                onSubmit={handleSubmit(values => login.mutate(values, { onSuccess: () => navigate(safeNext(params.get("next")), { replace: true }) }))}
                footer={(
                    <>
                    <Link to="/forgot-password">Forgot your password?</Link>
                    <span>New here? <Link to="/register">Create an account</Link></span>
                    </>
                )}
            >
                <Field label="Username or email" autoComplete="username" autoCapitalize="off" max={254} error={errors.identifier?.message} {...register("identifier")} />
                <Field label="Password" type="password" autoComplete="current-password" max={128} error={errors.password?.message} {...register("password")} />
            </AuthForm>
        </main>
    );
}
