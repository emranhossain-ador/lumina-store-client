import { auth } from "@/lib/auth";

/**
 * Better Auth catch-all route.
 * Only the endpoints needed by the login flow are exposed:
 * sign-up, sign-in, session lookup and sign-out.
 * To enable more later (e.g. social login), add its path segment to ALLOWED.
 */
const ALLOWED = [
    "/sign-up/email",
    "/sign-in/email",
    "/get-session",
    "/sign-out",
];

async function handler(req: Request) {
    const { pathname } = new URL(req.url);
    const subPath = pathname.replace(/^.*\/api\/auth/, "");
    if (!ALLOWED.includes(subPath)) {
        return Response.json({ error: "Not found" }, { status: 404 });
    }
    return auth.handler(req);
}

export { handler as GET, handler as POST };
