import React from "react";
import Navbar from "@/components/Navbar";

function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="w-screen h-screen">
            <Navbar />
            {children}
        </div>
    );
}

export default RootLayout;
