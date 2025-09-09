"use client";
import {SignedIn, SignedOut, UserButton} from "@clerk/nextjs";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="p-4 flex justify-between items-center bg-gray-100">
            <Link href="/">Home</Link>
            <div>
                <SignedIn>
                    <UserButton afterSignOutUrl="/login" userProfileMode="navigation" userProfileUrl="/profile" />
                </SignedIn>
                <SignedOut>
                    <Link href="/login">Sign In</Link>
                </SignedOut>
            </div>
        </nav>
    );
}
