import { BaseCard } from "@/types";
import AtkIcon from "@/assets/icons/atk.svg";
import HpIcon from "@/assets/icons/hp.svg";

export default function Card({ card }: { card: BaseCard }) {
  return (
    <div className="text-xl bg-emerald-700 border-2 border-emerald-600 rounded-md p-3 flex flex-col gap-4 transition-transform hover:-translate-y-1">
      <div className="font-bold flex justify-between">
        <h2 className="text-xl">{card.name}</h2>
        <span>{card.lvl}</span>
      </div>

      <div className="flex items-center justify-between font-bold mt-2 ">
        <div className="flex items-center">
          <AtkIcon className="size-6 fill-rose-600" />
          <span>{": " + card.atk}</span>
        </div>
        <div className="flex items-center">
          <HpIcon className="size-6 fill-rose-600" />
          <span>{": " + card.hp}</span>
        </div>
      </div>
    </div>
  );
}
