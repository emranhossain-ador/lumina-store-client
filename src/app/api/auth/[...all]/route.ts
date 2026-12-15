import { auth } from "@/lib/auth";

/**
 * Better Auth catch-all route.
 * Registration only: any endpoint other than sign-up returns 404.
 * To enable more later (e.g. sign-in), add its path segment to ALLOWED.
 */
const ALLOWED = ["/sign-up/email"];

async function handler(req: Request) {
    const { pathname } = new URL(req.url);
    const subPath = pathname.replace(/^.*\/api\/auth/, "");
    if (!ALLOWED.includes(subPath)) {
        return Response.json({ error: "Not found" }, { status: 404 });
    }
    return auth.handler(req);
}

export { handler as GET, handler as POST };
