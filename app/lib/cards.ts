import { BaseCard } from "@/types";

export const MOCK_CARDS: Record<string, BaseCard> = {
  "knight": {
    id: "knight",
    name: "Knight",
    lvl: 2,
    hp: 4,
    def: 2,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: -1 }, // top-left  
      { dx: 1, dy: -1, }, // top-rignt
      { dx: 0, dy: -1 }   // top
    ],
    ability: {
      id: "stun",
      name: "Stun"
    },
  },
  "golem": {
    id: "golem",
    name: "Golem",
    lvl: 3,
    hp: 9,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: 0 },  // left  
      { dx: 1, dy: 0, },  // rignt
      { dx: 0, dy: -1 }   // top
    ],
    ability: "",
    abilityType: "active",
  },

  "test": {
    id: "test",
    name: "Test Card",
    lvl: 2,
    hp: 4,
    def: 2,
    atk: 1,
    attackPattern: [
      { dx: -1, dy: -1 }, // top-left  
      { dx: 1, dy: -1, }, // top-rignt
      { dx: 0, dy: -1 }   // top
    ],
    ability: {id: "test"},
  }
};