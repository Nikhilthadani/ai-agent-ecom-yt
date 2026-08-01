import fs from "fs";
import path from "path";
import { UserMemory } from "./types";
import { console } from "inspector";

const STORE_PATH = path.join(process.cwd(), "user-pref.json");


class UserPreferenceStore {
    static getUserMemory(userId: string): UserMemory | undefined {
        try {
            return JSON.parse(fs.readFileSync(STORE_PATH, "utf-8"))[userId];
        } catch (error) {
            console.error(`Failed to get user memory for ${userId}: ${error}`);
            return undefined;
        }
    }


    static addFacts(userId: string, facts: string[]): void {
        const store = this.getUserMemory(userId);

        store!.facts = facts;

        store!.updatedAt = new Date().toISOString();

        this.save(userId, store!)


    }

    static save(userId: string, store: UserMemory): void {
        const data = JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
        data[userId] = store;

        fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
    }


}
export default UserPreferenceStore;