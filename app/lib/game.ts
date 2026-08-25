import { BoardConfig, GridCoordinate } from '@/types';

export const BOARD_CONFIG = {
    columns: 4,
    rows: 6
} as const satisfies BoardConfig;

export function generateBoardCoordinates(): readonly GridCoordinate[] {
    const tiles: GridCoordinate[] = [];
    for (let y = 0; y < BOARD_CONFIG.rows; y++) {
        for (let x = 0; x < BOARD_CONFIG.columns; x++) {
            tiles.push({ x, y });
        }
    }
    return tiles;
}
