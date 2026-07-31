import { MOCK_CARDS } from "@/lib/cards";
import { BaseCard, GridOffset } from "@/types";
import CardDisplay from "@/app/components/card";

export default function CardsPage() {
  const cards = Object.values(MOCK_CARDS);

  return (
    <main className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl mb-8 uppercase tracking-wider">Card Codex</h1>

        {/* Responsive Grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> */}
        <div className="grid grid-cols-5 gap-8">
          {cards.map((card) => (
            <CardDisplay key={card.id} card={card} />
          ))}
        </div>
      </div>
    </main>
  );
}


