
import Database from "bun:sqlite";
import { resolve } from 'path';
export const db = new Database('techworld.db');

// let query = db.prepare(`.schema`).run('test@mel.ew');


