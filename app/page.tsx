
import { Comic_Neue } from "next/font/google";


const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight:"400",
});

export default function Home() {
  return (
    <div className={`mx-auto bg-white space-y-4 ${comicNeue.className} rounded-xl p`}>
      
      <header className="text-4xl underline underline-offset-8 px-4 text-green-600">
        Zaky's Tic-tac-toe
      </header>
      <main className="space-y-6">
        <div className="flex justify-center items-center flex-col space-y-2">
          <div className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 border-2 border-green-600 rounded-md p-2 text-white ">Winner: Carrot 🥕</div>

          <button className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 rounded-full p-2 text-white ">Restart Game</button>
        </div>

        <div className="grid grid-cols-3 gap-4 mx-auto">
          <div>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
          <div>5</div>
          <div>6</div>
          <div>7</div>
          <div>8</div>
          <div>9</div>
        </div>
      </main>
    </div>
  );
}
