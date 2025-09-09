"use client";

import React, {useEffect, useState} from "react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";
import {Loader2} from "lucide-react";
import {useRouter} from "next/navigation";
import {useSignUp} from "@clerk/nextjs";
import {useUser} from "@clerk/nextjs";
import toast from "react-hot-toast";

const VerifyPage = () => {
    const [loading, setLoading] = useState(false);
    const [code, setCode] = useState("");
    const router = useRouter();
    const {isLoaded, signUp, setActive} = useSignUp();
    const {isSignedIn} = useUser();

    useEffect(() => {
        if (isSignedIn && isLoaded) {
            router.push("/");
        }
    }, [isLoaded, isSignedIn, router]);

    const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        if (!isLoaded || !signUp) {
            setLoading(false);
            throw new Error("SignUp object is not loaded.");
        }

        try {
            const result = await signUp.attemptEmailAddressVerification({code});
            await setActive({session: result.createdSessionId});
            console.log("result", result);
            setLoading(false);
            toast.success("Email verified successfully");
            router.push("/");
        } catch (error) {
            console.log("error", error);
            setLoading(false);
            toast.error("Error verifying email");
        }
    };

    return (
        <section className="w-screen h-screen flex justify-center items-center bg-gradient-to-br from-primary to-secondary">
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <h1 className="text-3xl font-bold">Verify Email</h1>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="w-[400px]">
                        <form className="flex flex-col gap-4 justify-center items-center" onSubmit={handleVerify}>
                            <div className="flex justify-center items-center gap-3 w-full">
                                <div className="flex flex-col justify-center gap-2 items-start w-full">
                                    <Label htmlFor="name">Code</Label>
                                    <Input
                                        type="number"
                                        name="code"
                                        placeholder="Code"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                    />
                                </div>
                            </div>
                            <Button className="mt-4 w-full" type="submit" disabled={loading}>
                                {loading ? (
                                    <div className="flex justify-center items-center gap-2">
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Verifying
                                    </div>
                                ) : (
                                    "Verify"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
};

export default VerifyPage;
