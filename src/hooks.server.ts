// src/hooks.server.ts
import type { Handle } from "@sveltejs/kit";
import { sessions } from "$lib/server/storeSession";
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';;

export const handle: Handle = async ({ event, resolve }) => {
    const sessionID = event.cookies.get('session_id');

    if (event.url.pathname.startsWith('/models/')) {
        const fileName = event.url.pathname.replace('/models/', '');
        const filePath = path.join(process.cwd(), 'client', 'models', fileName);
        if(existsSync(filePath)){
            const file = await readFile(filePath);
            return new Response(file, {
                headers: {
                    'Content-Type': 'model/gltf-binary',
                    'Cache-Control': 'public, max-age=604800'
                }
            });
        }
        console.log('[Models] Запрос:', event.url.pathname);
    }

    if (sessionID) {
        const sessionData = sessions.get(sessionID);

        if (sessionData) {
            event.locals.user = sessionData;
            console.log('Пользователь из сессии:', sessionData.email); // для отладки
        } else {
            // Сессия устарела или не найдена
            event.cookies.delete('session_id', { path: '/' });
            console.log('Сессия не найдена для ID:', sessionID);
        }
    } else {
        console.log('Кука session_id отсутствует');
    }

    return resolve(event);
}