import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field } from "@components";
import { ApiClientError } from "@services";
import { AuthForm } from "@features/auth/components";
import { useLogin } from "@features/auth/hooks";
import { loginSchema, type LoginForm } from "@features/auth/schemas";
import { safeNext } from "@features/auth/utils";

export function AuthLoginPage(){
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const login = useLogin();
    const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

    useEffect(() => {
        document.title = "Piecentage - Login";
    }, []);

    const message = login.error instanceof ApiClientError
        ? (login.error.status === 429 ? "Too many attempts. Try again in a little while." : login.error.message)
        : login.error ? "Could not reach the server" : null;
    return(
        <main id="page-auth-login" className="page">
            <AuthForm
                title="Login"
                subtitle="Piecentage"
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
                <Field
                    label="Username or email"
                    autoComplete="username"
                    autoCapitalize="off"
                    max={254}
                    error={errors.identifier?.message}
                    {...register("identifier")}
                    placeholder="example@mail.com"
                />
                <Field
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    max={128}
                    error={errors.password?.message}
                    {...register("password")}
                    placeholder={"*".repeat(12)} />
            </AuthForm>
        </main>
    );
}
