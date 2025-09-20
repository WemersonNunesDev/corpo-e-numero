import FormCal from "@/components/FomCal";

export default function Home() {
  return (
    <div className="w-full">
      <main className="container-base mx-auto p-4">
        <h1 className="text-3xl font-semibold">Bem vindo ao Corpo e Número!</h1>

        <FormCal />
      </main>
    </div>
  );
}
