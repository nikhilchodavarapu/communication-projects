const PAIRS = [
  "123",
  "147",
  "159",
  "132",
  "174",
  "195",
  "213",
  "231",
  "258",
  "285",
  "312",
  "321",
  "357",
  "375",
  "369",
  "396",
  "456",
  "465",
  "417",
  "471",
  "519",
  "591",
  "546",
  "564",
  "528",
  "582",
  "654",
  "645",
  "639",
  "693",
  "714",
  "741",
  "753",
  "735",
  "789",
  "798",
  "879",
  "897",
  "852",
  "825",
  "987",
  "978",
  "951",
  "915",
  "963",
  "936",
];

const areMatching = (requiredMoves, userMoves) => {
  for (let index = 0; index < requiredMoves.length; index++) {
    const move = requiredMoves[index];
    if (!userMoves.includes(move)) return false;
  }
  return true;
};

export const isGameFinished = (moves) => {
  console.log("Moves => ", moves);
  for (let index = 0; index < PAIRS.length; index++) {
    const isFinished = areMatching(PAIRS[index], moves);
    if (isFinished) return true;
  }
  return false;
};
