import { BoardConfig } from '@/types';

export const BOARD_CONFIG = {
    columns: 4,
    rows: 6
} as const satisfies BoardConfig; 