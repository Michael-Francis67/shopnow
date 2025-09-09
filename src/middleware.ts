// middleware.ts
import {clerkMiddleware} from "@clerk/nextjs/server";
import {NextResponse} from "next/server";

export default clerkMiddleware((auth, req) => {
    const {pathname} = req.nextUrl;

    // ✅ Allow Clerk webhook to bypass authentication
    if (pathname.startsWith("/api/webhooks/clerk")) {
        return NextResponse.next();
    }

    // Otherwise, continue as normal (Clerk will enforce auth)
    return NextResponse.next();
});

export const config = {
    matcher: [
        // Run Clerk middleware on all routes except:
        // - Next.js internals (_next)
        // - static files
        "/((?!_next|.*\\..*).*)",
    ],
};
