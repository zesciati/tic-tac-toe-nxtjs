
import { Comic_Neue } from "next/font/google";


const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight:"400",
});

export default function Home() {
  return (
    <div className={`mx-auto bg-white space-y-6 ${comicNeue.className} rounded-xl  mt-20 p-4`}>
      
      <header className="text-5xl underline underline-offset-12 px-4 text-green-600">
        Zaky's Tic-tac-toe
      </header>
      <main className="space-y-10 mx-auto">
        <div className="flex justify-center items-center flex-col space-y-2">
          <div className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 border-2 border-green-600 rounded-md py-3 px-4 text-white text-3xl font-semibold">Winner: Carrot 🥕</div>

          <button className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 rounded-full py-2 px-4 text-white font-semibold">Restart Game</button>
        </div>

        <div className="grid grid-cols-3 gap-14 place-items-center bg-white shadow-2xl rounded-2xl">
          <div>🐰</div>
          <div>🥕</div>
          <div>🐰</div>
          <div>4</div>
          <div>🥕</div>
          <div>🐰</div>
          <div>7</div>
          <div>🥕</div>
          <div>9</div>
        </div>
      </main>
    </div>
  );
}
