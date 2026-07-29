import { BaseCard } from "@/types";
import HeartIcon from "@/assets/icons/heart.svg";
import SwordIcon from "@/assets/icons/sword.svg";

export default function Card({ card }: { card: BaseCard }) {
  return (
    <div className="bg-emerald-700 border-2 border-emerald-600 rounded-md p-3 flex flex-col gap-4 transition-transform hover:-translate-y-1">
      <div className="text-xl font-bold flex justify-between">
        <h2 className="text-xl">{card.name}</h2>
        <span>{card.lvl}</span>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex gap-2 font-mono text-sm font-bold mt-2">
            <SwordIcon />
            <div className="bg-red-100 border-2 border-red-900 text-red-900 px-2 py-0.5 rounded">
              ATK: {card.atk}
            </div>
            <HeartIcon/>
            <div className="bg-green-100 border-2 border-green-900 text-green-900 px-2 py-0.5 rounded">
              HP: {card.hp}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
