import Link from "next/link";

// La interfaz está en frontend-vue; esta página solo orienta a quien abra el backend
export default function Home() {
  return (
    <main className="m-auto p-6 text-center">
      <h1 className="text-2xl font-semibold">API de Clientes</h1>
      <p className="mt-3">
        Endpoint:{" "}
        <Link className="underline" href="/api/clientes" prefetch={false}>
          /api/clientes
        </Link>
      </p>
      <p className="mt-1">
        La interfaz web se ejecuta por separado desde <code>frontend-vue</code>.
      </p>
    </main>
  );
}
