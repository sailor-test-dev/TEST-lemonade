import http from "node:http";
import { total } from "./price.js";

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  const cups = Math.max(1, Number(new URL(req.url, "http://localhost").searchParams.get("cups")) || 1);
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(`<!doctype html>
<title>TEST Lemonade</title>
<h1>TEST Lemonade</h1>
<form><label>Cups <input name="cups" type="number" min="1" value="${cups}"></label> <button>Work out</button></form>
<p id="total">Total: $${(total(cups) / 100).toFixed(2)}</p>
<p id="promo">Every 5th cup is on us</p>`);
}).listen(port, () => console.log(`Listening on ${port}`));
