import { PlayerId } from './';

export interface BaseCard {
    id: string;
    name: string;
    role: CardRole;
    lvl: number;
    hp: number;
    def?: number;
    atk: number;
    attackPattern: GridOffset[];
    ability?: Ability;
}

export type CardRole = "WARRIOR" | "RANGER" | "TANK";

export interface GridOffset {
    dx: number;
    dy: number;
}

export interface Ability {
    id: string;
    name: string;
    description: string;
    type: "ACTIVE" | "PASSIVE";
    trigger: "ON_ATTACK" | "ON_ACTIVATE";
    cooldown?: number;
    payload: {
        statusType?: "STUN" | "WEAKEN",
        duration?: number,
        targetPattern: GridOffset[];
    };
}

export interface InGameCard extends BaseCard {
    instanceId: string;
    owner: PlayerId;
    x: number;
    y: number;
}
