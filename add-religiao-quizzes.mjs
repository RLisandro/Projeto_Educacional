import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("data/educacao-e-mais.sqlite");
const discipline = db.prepare("select id, name from disciplines where name = ?").get("Ensino Religioso");
if (!discipline) throw new Error("A disciplina Ensino Religioso ainda não foi inicializada.");
console.log(`Ensino Religioso está disponível na disciplina #${discipline.id}. O conteúdo é mantido pelo seed SQLite.`);
