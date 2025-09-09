"use client";

import React from "react";
import {UserProfile} from "@clerk/nextjs";
import OrdersPage from "./orders/page";

const ProfilePage = () => {
    return (
        <div className="w-screen h-screen">
            <UserProfile routing="hash">
                <UserProfile.Page label="Orders" url="orders" labelIcon={<span>📦</span>}>
                    <OrdersPage />
                </UserProfile.Page>
            </UserProfile>
        </div>
    );
};

export default ProfilePage;
