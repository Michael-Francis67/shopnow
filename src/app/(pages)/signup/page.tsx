"use client";

import React, {useEffect, useState} from "react";
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";
import {Loader2} from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useSignUp, useUser} from "@clerk/nextjs";
import {currentUser} from "@clerk/nextjs/server";
import toast from "react-hot-toast";

const SignUp = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        username: "",
    });
    const [loading, setLoading] = useState(false);
    const {isLoaded, signUp, setActive} = useSignUp();
    const router = useRouter();

    const {isSignedIn} = useUser();

    useEffect(() => {
        if (isSignedIn && isLoaded) {
            router.push("/");
        }
    }, [isLoaded, isSignedIn, router]);

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        if (!isLoaded || !signUp) {
            setLoading(false);
            throw new Error("SignUp object is not loaded.");
        }

        try {
            const result = await signUp.create({
                firstName: formData.firstName,
                lastName: formData.lastName,
                emailAddress: formData.email,
                username: formData.username,
                password: formData.password,
            });

            console.log("result", result);

            toast.success("Account created successfully, please verify your email");

            await signUp.prepareEmailAddressVerification({strategy: "email_code"});

            router.push("/verify-email");

            setLoading(false);
        } catch (error) {
            console.log("error", error);
            setLoading(false);
            toast.error("Error creating account");
        }
    };
    return (
        <section className="w-screen h-screen flex justify-center items-center bg-gradient-to-br from-primary to-secondary">
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1 className="text-3xl font-bold">Sign Up</h1>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="flex flex-col gap-4 justify-center items-center" onSubmit={handleSignUp}>
                            <div className="flex justify-center items-center gap-3">
                                <div className="flex flex-col justify-center gap-2 items-start">
                                    <Label htmlFor="name">First Name</Label>
                                    <Input
                                        type="text"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                    />
                                </div>
                                <div className="flex flex-col justify-center gap-2 items-start">
                                    <Label htmlFor="name">Last Name</Label>
                                    <Input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center gap-2 items-start w-full">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                            <div className="flex flex-col justify-center gap-2 items-start w-full">
                                <Label htmlFor="email">Username</Label>
                                <Input
                                    type="text"
                                    name="username"
                                    placeholder="Username"
                                    value={formData.username}
                                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                                />
                            </div>
                            <div className="flex flex-col justify-center gap-2 items-start w-full">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                />
                            </div>

                            <div className="w-full">
                                <Button className="w-full" type="submit" disabled={loading}>
                                    {loading ? (
                                        <div className="flex items-center gap-2">
                                            <Loader2 className="animate-spin" />
                                            Loading...
                                        </div>
                                    ) : (
                                        "Sign Up"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <p className="text-center w-full">
                            Already have an account?{" "}
                            <Link href={"/login"} className="text-blue-900 hover:underline">
                                Log In
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </section>
    );
};

export default SignUp;
