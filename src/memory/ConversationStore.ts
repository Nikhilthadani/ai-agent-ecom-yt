import fs from 'node:fs';
import path from 'node:path';
import type { MessageParam } from '@anthropic-ai/sdk/resources/messages';
import type { ConversationStore as StoreType, Session } from './types';

const STORE_PATH = path.join(process.cwd(), "data.json");

function loadStore(): StoreType {
    try {
        return JSON.parse(fs.readFileSync(STORE_PATH, "utf8"))
    } catch (error) {
        console.log("Error parsing the data", error);
        return { sessions: {} }

    }
}

function saveStore(store: StoreType): void {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2))
}

export class ConversationStore {

    static getSessionById(sessionId: string): Session | undefined {
        const store = loadStore();
        return store.sessions[sessionId] ?? undefined
    }

    static createSession(sessionId: string): Session {
        const store = loadStore();
        if (store.sessions[sessionId]) {
            return store.sessions[sessionId];
        }

        const now = new Date().toISOString();
        const session: Session = {
            sessionId,
            createdAt: now,
            updatedAt: now,
            messages: []
        }
        store.sessions[sessionId] = session;

        saveStore(store);
        return session;
    }

    static getMessages(sessionId: string): MessageParam[] | undefined {
        return this.getSessionById(sessionId)?.messages ?? undefined;
    }

    static saveMessages(sessionId: string, messages: MessageParam[]):void {
        const store = loadStore();
        if (!store.sessions[sessionId]) {
            const now = new Date().toISOString();
            store.sessions[sessionId] = {
                sessionId,
                createdAt: now,
                updatedAt: now,
                messages: []
            }
        }

        store.sessions[sessionId] = {
            ...store.sessions[sessionId],
            updatedAt: new Date().toISOString(),
            messages
        }

        saveStore(store);
    }

    static clear(sessionId:string):void{
        const store = loadStore();
        delete store.sessions[sessionId];
        saveStore(store);
    }


    static listSession():Session[]{
        const store = loadStore();
        return Object.values(store.sessions).sort((a,b)=>new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    }
}