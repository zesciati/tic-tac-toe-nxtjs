import Image from "next/image";

export default function Home() {
  return (
    <div className="mx-auto">
      <header className="text-4xl underline underline-offset-8">
        Zaky's Tic-tac-toe
      </header>
      <main>
        <div>Winner: Carrot 🥕</div>

        <button>Restart Game</button>

        <div className="grid grid-cols-3 gap-4"> </div>
      </main>
    </div>
  );
}
