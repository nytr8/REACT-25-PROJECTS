import React, { useState } from "react";

const RandomColorGen = () => {
  const [colorType, setcolorType] = useState("hex");
  const [color, setColor] = useState("#000000");
  const activeBtn =
    "bg-orange-400 text-white scale-[1.02] ring-3 ring-orange-200";

  const inactiveBtn = "bg-amber-100 text-stone-800 hover:bg-orange-300";
  //   console.log(colorType);
  function randomNumberGen(arrlength) {
    let num = Math.floor(Math.random() * arrlength);
    return num;
  }
  function handleHexColor() {
    let hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexNumber = "";
    for (let index = 0; index < 6; index++) {
      hexNumber += hex[randomNumberGen(hex.length)];
    }
    setColor(`#${hexNumber}`);
  }

  function handleRgbColor() {
    let r = randomNumberGen(256);
    let g = randomNumberGen(256);
    let b = randomNumberGen(256);
    setColor(`rgb(${r}, ${g}, ${b})`);
  }
  return (
    <div
      className=" flex flex-col gap-10 items-center justify-center h-screen w-full text-white"
      style={{ background: color }}
    >
      <div className="flex gap-3 text-stone-800 ">
        <button
          onClick={() => setcolorType("hex")}
          className={`rounded-3xl text-2xl px-5 py-2 font-bold capitalize transition-all
       ${colorType === "hex" ? activeBtn : inactiveBtn}`}
        >
          hex color
        </button>

        <button
          onClick={() => setcolorType("rgb")}
          className={`rounded-3xl text-2xl px-5 py-2 font-bold capitalize transition-all
    ${colorType === "rgb" ? activeBtn : inactiveBtn}`}
        >
          rgb color
        </button>
        <button
          onClick={() => {
            colorType == "hex" ? handleHexColor() : handleRgbColor();
          }}
          className="bg-amber-100 rounded-3xl text-2xl px-5 py-2 hover:bg-orange-300 active:scale-[1.02] font-bold capitalize"
        >
          generate random {colorType} color
        </button>
      </div>
      <div className="flex gap-2 text-7xl">
        {/* <h1>{colorType}</h1> */}
        {/* <span>:</span> */}
        <h2 className="text-neutral-200 text-shadow-lg">{color}</h2>
      </div>
    </div>
  );
};

export default RandomColorGen;
