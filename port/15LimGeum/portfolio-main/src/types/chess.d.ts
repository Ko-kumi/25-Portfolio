declare module 'chess.js' {
  export class Chess {
    constructor(fen?: string);
    moves(options?: any): any[];
    move(move: any): any;
    undo(): any;
    reset(): void;
    fen(): string;
    board(): any[][];
    turn(): 'w' | 'b';
    in_check(): boolean;
    in_checkmate(): boolean;
    in_draw(): boolean;
    in_stalemate(): boolean;
    in_threefold_repetition(): boolean;
    insufficient_material(): boolean;
    game_over(): boolean;
  }

  export interface Move {
    color: 'w' | 'b';
    from: string;
    to: string;
    san: string;
    flags: string;
    piece: string;
    captured?: string;
    promotion?: string;
  }
}
