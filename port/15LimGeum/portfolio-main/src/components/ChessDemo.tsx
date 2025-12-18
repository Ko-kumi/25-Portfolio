import React, { useMemo, useState } from 'react';
import { Chess, Move } from 'chess.js';
import { motion } from 'framer-motion';

type Square = string;

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'];

const SQUARE_COLOR = (fIdx: number, rIdx: number) =>
  (fIdx + rIdx) % 2 === 0 ? '#EEE' : '#779952';

const PIECE_GLYPH: Record<string, string> = {
  P: '♙',
  N: '♘',
  B: '♗',
  R: '♖',
  Q: '♕',
  K: '♔',
  p: '♟',
  n: '♞',
  b: '♝',
  r: '♜',
  q: '♛',
  k: '♚',
};

const PIECE_VALUE: Record<string, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

const ChessDemo: React.FC = () => {
  const [game] = useState(() => new Chess());
  const [refresh, setRefresh] = useState(0);
  const [selected, setSelected] = useState<Square | null>(null);
  const [legalTargets, setLegalTargets] = useState<Set<Square>>(new Set());
  const [moves, setMoves] = useState<Move[]>([]);
  const [checkmateSquare, setCheckmateSquare] = useState<string | null>(null);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);

  const board = useMemo(() => game.board(), [game, refresh]);

  const scoreDiff = useMemo(() => {
    const whiteScore = capturedWhite.reduce(
      (acc, p) => acc + PIECE_VALUE[p.toLowerCase()],
      0
    );
    const blackScore = capturedBlack.reduce(
      (acc, p) => acc + PIECE_VALUE[p.toLowerCase()],
      0
    );
    return whiteScore - blackScore;
  }, [capturedWhite, capturedBlack]);

  const reset = () => {
    game.reset();
    setSelected(null);
    setLegalTargets(new Set());
    setMoves([]);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setCheckmateSquare(null);
    setRefresh((x) => x + 1);
  };

  const handleMove = (move: Move) => {
    if (move.captured) {
      const piece = move.captured;
      if (move.color === 'w') setCapturedWhite((prev) => [...prev, piece]);
      else setCapturedBlack((prev) => [...prev, piece]);
    }

    setMoves((prev) => [...prev, move]);
    setSelected(null);
    setLegalTargets(new Set());
    setRefresh((x) => x + 1);
  };

  const detectCheckmate = (move: Move) => {
    if (!game.in_checkmate()) {
      setCheckmateSquare(null);
      return;
    }

    const loser = move.color === 'w' ? 'b' : 'w';
    const newBoard = game.board();
    for (let r = 0; r < 8; r += 1) {
      for (let f = 0; f < 8; f += 1) {
        const cell = newBoard[r][f];
        if (cell?.type === 'k' && cell.color === loser) {
          setCheckmateSquare(FILES[f] + RANKS[7 - r]);
          return;
        }
      }
    }
  };

  const onSquareClick = (sq: Square) => {
    if (!selected) {
      const movesFrom = game.moves({ square: sq, verbose: true }) as Move[];
      if (movesFrom.length > 0) {
        setSelected(sq);
        setLegalTargets(new Set(movesFrom.map((m) => m.to as Square)));
      }
      return;
    }

    if (selected === sq) {
      setSelected(null);
      setLegalTargets(new Set());
      return;
    }

    try {
      const move = game.move({ from: selected, to: sq, promotion: 'q' });
      if (move) {
        handleMove(move);
        detectCheckmate(move);
      } else {
        const movesFrom = game.moves({ square: sq, verbose: true }) as Move[];
        if (movesFrom.length > 0) {
          setSelected(sq);
          setLegalTargets(new Set(movesFrom.map((m) => m.to as Square)));
        } else {
          setSelected(null);
          setLegalTargets(new Set());
        }
      }
    } catch {
      setSelected(null);
      setLegalTargets(new Set());
    }
  };

  return (
    <motion.section
      id="chess"
      className="container py-5"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-center mb-3">체스</h2>
      <p className="text-center text-muted mb-4">
        체스 엔진: <code>chess.js</code>
      </p>

      <div className="row g-4 align-items-start">
        <div className="col-lg-6 d-flex flex-column align-items-center">
          <div
            className="text-center mb-2"
            style={{ fontSize: '1.3rem', fontWeight: 600 }}
          >
            {capturedBlack.map((p, i) => (
              <span key={i} style={{ marginRight: 4 }}>
                {PIECE_GLYPH[p]}
              </span>
            ))}
            <span
              style={{
                margin: '0 16px',
                color:
                  scoreDiff > 0
                    ? '#2ecc71'
                    : scoreDiff < 0
                      ? '#e74c3c'
                      : '#555',
              }}
            >
              {scoreDiff === 0
                ? '±0'
                : scoreDiff > 0
                  ? `+${scoreDiff}`
                  : `${scoreDiff}`}
            </span>
            {capturedWhite.map((p, i) => (
              <span key={i} style={{ marginLeft: 4 }}>
                {PIECE_GLYPH[p.toUpperCase()]}
              </span>
            ))}
          </div>

          <div
            style={{
              width: 'min(90vw, 520px)',
              aspectRatio: '1 / 1',
              display: 'grid',
              gridTemplateColumns: 'repeat(8, 1fr)',
              border: '6px solid #333',
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            {[...RANKS].reverse().map((r, rIdx) =>
              FILES.map((f, fIdx) => {
                const sq = (f + r) as Square;
                const cell = board[rIdx][fIdx];
                const piece = cell
                  ? cell.color === 'w'
                    ? cell.type.toUpperCase()
                    : cell.type
                  : '';
                const isSelected = selected === sq;
                const isTarget = legalTargets.has(sq);

                return (
                  <button
                    key={sq}
                    type="button"
                    onClick={() => onSquareClick(sq)}
                    style={{
                      position: 'relative',
                      border: 'none',
                      background: SQUARE_COLOR(fIdx, rIdx),
                      padding: 0,
                      cursor: 'pointer',
                      width: '100%',
                      aspectRatio: '1 / 1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-label={sq}
                  >
                    {checkmateSquare === sq && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(255,0,0,0.45)',
                          boxShadow: '0 0 15px 5px rgba(255,0,0,0.8)',
                          zIndex: 1,
                        }}
                      />
                    )}
                    {isSelected && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          boxShadow:
                            'inset 0 0 0 4px rgba(255,215,0,0.9)',
                        }}
                      />
                    )}
                    {isTarget && !isSelected && (
                      <div
                        style={{
                          position: 'absolute',
                          inset: '35%',
                          borderRadius: '50%',
                          background: 'rgba(0,0,0,0.35)',
                        }}
                      />
                    )}
                    <span
                      style={{
                        fontSize: '2.2rem',
                        userSelect: 'none',
                        color: cell?.color === 'w' ? '#fff' : '#000',
                        textShadow:
                          cell?.color === 'w'
                            ? '0 1px 0 rgba(0,0,0,0.7)'
                            : '0 1px 2px rgba(255,255,255,0.3)',
                        lineHeight: 1,
                      }}
                    >
                      {piece && PIECE_GLYPH[piece]}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="d-flex gap-2 mb-3">
            <button className="btn btn-dark" onClick={reset}>
              리셋
            </button>
          </div>

          <div
            className="border rounded p-3"
            style={{ maxHeight: 360, overflow: 'auto' }}
          >
            <h5 className="mb-3">기보</h5>
            {moves.length === 0 ? (
              <p className="text-muted">아직 수를 두지 않았습니다. 첫 수를 두세요.</p>
            ) : (
              <ol className="mb-0">
                {moves.map((m, i) => (
                  <li key={i}>
                    {m.san}{' '}
                    <span className="text-muted">
                      ({m.from}→{m.to})
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ChessDemo;
