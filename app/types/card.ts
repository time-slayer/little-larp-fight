import { PlayerId } from './';

export interface BaseCard {
    id: string;
    name: string;
    lvl: number;
    hp: number;
    def?: number;
    atk: number;
    attackPattern: AttackOffcet[];
    ability: string;
    abilityType: "active" | "passive";
}

export interface AttackOffcet {
    dx: number;
    dy: number;
}

export interface InGameCard extends BaseCard {
    instanceId: string;
    owner: PlayerId;
    x: number;
    y: number;
}