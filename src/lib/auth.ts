import { APIError, betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db, ensureUsernameIndex, USERNAME_COLLATION } from "./db";

export const auth = betterAuth({
    database: mongodbAdapter(db),

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 4,
        maxPasswordLength: 10,
    },

    user: {
        additionalFields: {
            username: {
                type: "string",
                required: true,
                input: true,
            },
            role: {
                type: "string",
                required: false,
                defaultValue: "customer",
                input: false,
            },
        },
    },

    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const username =
                        typeof user.username === "string"
                            ? user.username.trim()
                            : "";

                    if (username.length < 3) {
                        throw new APIError("UNPROCESSABLE_ENTITY", {
                            message: "Username must be at least 3 characters",
                        });
                    }

                    await ensureUsernameIndex();

                    const existing = await db
                        .collection("user")
                        .findOne(
                            { username },
                            { collation: USERNAME_COLLATION }
                        );

                    if (existing) {
                        throw new APIError("CONFLICT", {
                            message: "Username already taken",
                        });
                    }

                    // Demo rule: accounts created with an "admin…" email
                    // become admins, so they see the Dashboard button.
                    const email = typeof user.email === "string" ? user.email.trim().toLowerCase() : "";
                    const role = email.startsWith("admin") ? "admin" : "customer";

                    return {
                        data: {
                            ...user,
                            username,
                            role,
                        },
                    };
                },
            },
        },
    },
});

export type Session = typeof auth.$Infer.Session;