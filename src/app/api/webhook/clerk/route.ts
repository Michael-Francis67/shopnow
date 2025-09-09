// app/api/webhooks/clerk/route.ts
import {Webhook} from "svix";
import {headers} from "next/headers";
import {NextRequest, NextResponse} from "next/server";
import {connectDB} from "@/connectDB/db";
import User from "@/models/user.model";

connectDB();

export async function POST(req: NextRequest) {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
        return NextResponse.json({error: "Missing Clerk webhook secret"}, {status: 500});
    }

    // Clerk sends headers you need to verify
    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    if (!svix_id || !svix_timestamp || !svix_signature) {
        return NextResponse.json({error: "Missing svix headers"}, {status: 400});
    }

    // Get raw body text (important for verification)
    const payload = await req.text();
    const body = JSON.parse(payload);

    console.log("Clerk webhook payload:", body);

    // Verify webhook signature
    const wh = new Webhook(WEBHOOK_SECRET);

    try {
        wh.verify(payload, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        });
    } catch (err) {
        console.error("Webhook verification failed:", err);
        return NextResponse.json({error: "Invalid signature"}, {status: 400});
    }

    // Handle event
    const eventType = body.type;
    console.log("Clerk webhook event:", eventType, body.data);

    const {id, email_addresses, first_name, last_name, image_url, username} = body.data;

    if (eventType === "user.created") {
        // e.g. save user to DB
        const userExists = await User.findOne({clerkId: id});

        if (!userExists) {
            const user = new User({
                clerkId: id,
                firstName: first_name,
                lastName: last_name,
                email: email_addresses[0].email_address,
                profileImage: image_url,
                username: username,
            });
            await user.save();
        }
    }

    if (eventType === "user.updated") {
        // e.g. update user in DB
        const user = await User.findOneAndUpdate(
            {clerkId: id},
            {
                firstName: first_name,
                lastName: last_name,
                email: email_addresses[0].email_address,
                profileImage: image_url,
                username: username,
            },
            {new: true}
        );

        if (!user) {
            const user = new User({
                clerkId: id,
                firstName: first_name,
                lastName: last_name,
                email: email_addresses[0].email_address,
                profileImage: image_url,
                username: username,
            });
            await user.save();
        }
    }

    if (eventType === "user.deleted") {
        // e.g. remove user from DB
        await User.findOneAndDelete({clerkId: id});

        return NextResponse.json({message: "User deleted"}, {status: 200});
    }

    return NextResponse.json({message: "Webhook received"}, {status: 200});
}
