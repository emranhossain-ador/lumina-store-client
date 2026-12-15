import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    plugins: [
        inferAdditionalFields({
            user: {
                username: {
                    type: "string",
                },
                role: {
                    type: "string",
                    required: false,
                    input: false,
                },
            },
        }),
    ],
});

export const { signIn, signUp, signOut, useSession } = authClient;