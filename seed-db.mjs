import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("data/educacao-e-mais.sqlite");
console.log(db.prepare("select count(*) as disciplines from disciplines").get());
console.log("SQLite é inicializado automaticamente pelo servidor com data/content-seed.json.");
