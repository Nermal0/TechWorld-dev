// src/routes/api/createProduct/+server.ts
import { db } from "../../../db.js";
import { sessions } from "$lib/server/storeSession";
import { json } from "@sveltejs/kit";
import path from 'node:path';

export async function POST({ cookies, request }) {
    try {
        let sessionID = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);

        if (!sessionID || !user || user.role !== 'admin') {
            throw new Error('Доступ запрещён!');
        }

        let formData = await request.formData();

        let name = formData.get('name') as string;
        let price = parseInt(formData.get('price') as string);
        let quantity = parseInt(formData.get('quantity') as string);
        let category = formData.get('category') as string;
        let description = formData.get('description') as string;
        let model_src = formData.get('model_src') as File;
        let is_available = formData.get('is_available') !== null;

        if (!name || !price || !quantity || !category || !description || !model_src) {
            return json({ success: false, message: 'Некоторые поля пустые!' });
        }

        if (!model_src.name.endsWith('.glb')) {
            return json({ success: false, message: 'Допускается только формат .glb!' });
        }

        let existing = db.prepare(`SELECT * FROM products WHERE name = ?`).get(name);
        if (existing) {
            return json({ success: false, message: 'Товар с таким именем уже существует!' });
        }

        let fileName = model_src.name;
        let fileNameWithoutType = fileName.replace('.glb', '');
        let buffer = await model_src.arrayBuffer();

        // process.cwd() → папка откуда запущен bun run index.js
        // Если запускаете из build/ → build/client/models/
        const uploadDir = path.join(process.cwd(), 'client', 'models');
        
        console.log('[Upload] Сохраняем в:', uploadDir);
        
        await Bun.write(path.join(uploadDir, fileName), buffer);

        db.prepare(`
            INSERT INTO products(name, price, is_available, model_src, description, quantity, category)
            VALUES(?, ?, ?, ?, ?, ?, ?)
        `).run(name, price, Number(is_available), fileNameWithoutType, description, quantity, category);

        return json({ success: true });

    } catch (error) {
        if (error instanceof Error) {
            return json({ success: false, message: error.message });
        }
        console.error(error);
        return json({ success: false, message: 'Неизвестная ошибка!' });
    }
}