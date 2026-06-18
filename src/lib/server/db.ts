
import {Database} from "bun:sqlite";
import { resolve } from 'path';

let dbPath = resolve(process.cwd(), '../../../techworld.db');
export const db = new Database(dbPath);
console.log(dbPath);



