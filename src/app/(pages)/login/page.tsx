"use client";

import React, {useEffect, useState} from "react";
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";
import {Loader2} from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useSignIn, useUser} from "@clerk/nextjs";
import {currentUser} from "@clerk/nextjs/server";
import toast from "react-hot-toast";

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {isLoaded, signIn, setActive} = useSignIn();
    const {isSignedIn} = useUser();

    useEffect(() => {
        if (isSignedIn && isLoaded) {
            router.push("/");
        }
    }, [isLoaded, isSignedIn, router]);

    const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        if (!isLoaded || !signIn) {
            setLoading(false);
            throw new Error("SignUp object is not loaded.");
        }

        try {
            const result = await signIn.create({identifier: formData.email, password: formData.password});

            console.log("result", result);

            if (result.status === "complete") {
                await setActive({session: result.createdSessionId});
                toast.success("Logged in successfully");
                router.push("/");
            }
            setLoading(false);
        } catch (error) {
            console.log("error", error);
            setLoading(false);
            toast.error("Error logging in");
        }
    };
    return (
        <section className="w-screen h-screen flex justify-center items-center bg-gradient-to-br from-primary to-secondary">
            <div className="w-[400px]">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1 className="text-3xl font-bold">Login</h1>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="flex flex-col gap-4 justify-center items-center" onSubmit={handleSignIn}>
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
                                        "Login"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <p className="text-center w-full">
                            Don&apos;t have an account yet?{" "}
                            <Link href={"/signup"} className="text-blue-900 hover:underline">
                                Sign Up
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </section>
    );
};

export default LoginPage;
