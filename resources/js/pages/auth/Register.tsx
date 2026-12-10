import { Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '', // la regla "confirmed" del servidor busca este campo
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/register');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#FDFDFC] px-6 text-[#1b1b18]">
            <form onSubmit={submit} className="w-full max-w-sm space-y-4">
                <h1 className="text-xl font-medium">Crear cuenta</h1>

                <div>
                    <label htmlFor="name" className="mb-1 block text-sm">Nombre</label>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="w-full rounded border border-[#19140035] px-3 py-2 text-sm"
                        autoFocus
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="mb-1 block text-sm">Correo</label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded border border-[#19140035] px-3 py-2 text-sm"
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

                <div>
                    <label htmlFor="password_confirmation" className="mb-1 block text-sm">Repetir contraseña</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="w-full rounded border border-[#19140035] px-3 py-2 text-sm"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded bg-[#1b1b18] px-4 py-2 text-sm text-white disabled:opacity-50"
                >
                    Registrarme
                </button>

                <p className="text-sm text-[#706f6c]">
                    ¿Ya tienes cuenta?{' '}
                    <Link href="/login" className="underline">Inicia sesión</Link>
                </p>
            </form>
        </div>
    );
}
