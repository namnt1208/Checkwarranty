
import { storage } from "./server/storage";

async function checkUsers() {
    const admin = await storage.getUserByUsername("admin");
    console.log("Admin user:", JSON.stringify(admin, null, 2));
}

checkUsers().catch(console.error);
