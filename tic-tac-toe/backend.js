import { isGameFinished } from "./winning-pairs.js";

const handleRequest = async (req, values) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  };
  const player = values.filter((x) => x !== "").length % 2;
  if (req.method === "GET") {
    return new Response(JSON.stringify({ values, player }), {
      headers,
    });
  }
  const symbol = player ? "❌" : "⭕";
  const position = await req.json();
  values[position - 1] = symbol;
  const moves = values.reduce(
    (playerMoves, x, i) =>
      (x === symbol ? playerMoves.push(i + 1) : 1) && playerMoves,
    [],
  );
  const finished = isGameFinished(moves.join(""));
  return new Response(JSON.stringify({ values, player, finished }), {
    headers,
  });
};

const main = () => {
  const values = Array.from({ length: 9 }, (_) => "");
  Deno.serve({ port: 8080 }, (req) => handleRequest(req, values));
};

main();
