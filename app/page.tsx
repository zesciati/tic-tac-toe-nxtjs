"use client";
import { Comic_Neue } from "next/font/google";
import { useState } from "react";

const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight: "400",
});

// const cardBunny = [
//   {id:1, iconbunny:"🐰", iconcarrot:"🥕"}
// ]

// semua kombinasi 3 kotak yang membuat menang
const garisMenang = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // baris
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // kolom
  [0, 4, 8],
  [2, 4, 6], // diagonal
];

export default function Home() {
  const [kotak, setKotak] = useState<(string | null)[]>(Array(9).fill(null));
  const [giliranBunny, setGiliranBunny] = useState(true);

  // cari pemenang dari isi papan sekarang
  const garis = garisMenang.find(
    ([a, b, c]) => kotak[a] && kotak[a] === kotak[b] && kotak[a] === kotak[c],
  );

  const pemenang = garis ? kotak[garis[0]] : null;
  const seri = !pemenang && kotak.every((isi) => isi !== null);

  function klikKotak(index: number) {
    // abaikan kalau kotak sudah terisi atau game selesai
    if (kotak[index] || pemenang) return;

    const salinan = [...kotak];
    salinan[index] = giliranBunny ? "🐰" : "🥕";
    setKotak(salinan);
    
    setGiliranBunny(!giliranBunny);
  }

  function restart() {
    setKotak(Array(9).fill(null));
    setGiliranBunny(true);
  }

  let status = `Giliran: ${giliranBunny ? "Bunny 🐰" : "Carrot 🥕"}`;
  if (pemenang)
    status = `Winner: ${pemenang === "🐰" ? "Bunny 🐰" : "Carrot 🥕"}`;
  if (seri) status = "Seri!";

  return (
    <div
      className={`mx-auto bg-white space-y-6 ${comicNeue.className} rounded-xl  mt-20 p-4`}
    >
      <header className="text-5xl underline underline-offset-12 px-4 text-green-600">
        Zaky's Tic-tac-toe
      </header>
      <main className="space-y-6 mx-auto">
        <div className="flex justify-center items-center flex-col space-y-4">
          <div className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 border-2 border-green-600 rounded-md py-3 px-4 text-white text-3xl font-semibold">
            {status}
          </div>

          <button
            className="bg-linear-to-r from-pink-500 via-red-500 to-orange-500 rounded-full py-2 px-4 text-white font-semibold"
            onClick={restart}
          >
            Restart Game
          </button>
        </div>

        <div className="grid grid-cols-3 gap-y-1 gap-x-2 place-items-center bg-white shadow-2xl rounded-2xl p-4 max-w-74 mx-auto">
          {kotak.map((isi, index) => (
            <button
              key={index}
              onClick={() => klikKotak(index)}
              className="border-2 w-20 h-19 rounded-lg border-green-600 bg-green-50 hover:bg-green-200"
            >
              {isi}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
