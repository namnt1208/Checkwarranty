
import { db } from "./server/db";
import { warranties, users } from "./shared/schema";
import { sql } from "drizzle-orm";
import { hashPassword } from "./server/auth";

async function clearData() {
    console.log("Clearing all data...");

    // Delete all warranties
    await db.delete(warranties);
    console.log("Warranties cleared.");

    // Delete all users
    await db.delete(users);
    console.log("Users cleared.");

    // Re-create the admin user
    const adminPassword = process.env.ADMIN_PASSWORD || "admin_password_change_me";
    const hashedPassword = await hashPassword(adminPassword);
    await db.insert(users).values({
        username: "admin",
        password: hashedPassword,
        isAdmin: true,
    });
    console.log("Admin user re-created: admin / [PROTECTED]");

    process.exit(0);
}

clearData().catch((err) => {
    console.error("Error clearing data:", err);
    process.exit(1);
});
