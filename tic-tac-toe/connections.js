const handleRequest = (req) => {
  console.log(req);
  const content = Deno.readTextFileSync("frontend.html");
  return new Response(content, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "text/html",
    },
  });
};

const main = () => {
  Deno.serve({ port: 8000 }, handleRequest);
};

main();
