import { router } from '@inertiajs/react';

interface Props {
    name: string;
}

export default function Dashboard({ name }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#FDFDFC] px-6 text-[#1b1b18]">
            <main className="space-y-4 text-center">
                <h1 className="text-xl font-medium">Hola, {name}</h1>
                <p className="text-sm text-[#706f6c]">Tu sesión está iniciada.</p>
                <button
                    onClick={() => router.post('/logout')}
                    className="rounded bg-[#1b1b18] px-4 py-2 text-sm text-white"
                >
                    Cerrar sesión
                </button>
            </main>
        </div>
    );
}
