import { Link, useForm } from '@inertiajs/react';

export default function Login() {
    // useForm guarda los datos, el estado de envío y los errores de validación
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/login');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#FDFDFC] px-6 text-[#1b1b18]">
            <form onSubmit={submit} className="w-full max-w-sm space-y-4">
                <h1 className="text-xl font-medium">Iniciar sesión</h1>

                <div>
                    <label htmlFor="email" className="mb-1 block text-sm">Correo</label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded border border-[#19140035] px-3 py-2 text-sm"
                        autoFocus
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="password" className="mb-1 block text-sm">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full rounded border border-[#19140035] px-3 py-2 text-sm"
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                </div>

                <label className="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    Recordarme
                </label>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded bg-[#1b1b18] px-4 py-2 text-sm text-white disabled:opacity-50"
                >
                    Entrar
                </button>

                <p className="text-sm text-[#706f6c]">
                    ¿No tienes cuenta?{' '}
                    <Link href="/register" className="underline">Regístrate</Link>
                </p>
            </form>
        </div>
    );
}
