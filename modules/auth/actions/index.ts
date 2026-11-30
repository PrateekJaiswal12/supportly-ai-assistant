"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { signUpSchema, signInSchema, SignInInput, SignUpInput } from "@/modules/auth/schemas";


export async function getCurrentUser() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return session?.user || null;
} 

// export async function getCurrentUserWithRole() {
//     const session = await auth.api.getSession({
//         headers: await headers(),
//     });

//     if(!session?.user) {
//         return null;
//     }

//     return session.user;
// }

export async function requireAuth() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/sign-in");
    }

    return session;
}

export async function requireUnAuth() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (session) {
        redirect("/");
    }
}

export async function signInAction(data: SignInInput) {
    const { email, password } = signInSchema.parse(data);

    await auth.api.signInEmail({
        body: { email, password },
        headers: await headers()
    })
    redirect("/");
}

export async function signUpAction(data: SignUpInput) {
    const { name, email, password } = signUpSchema.parse(data);

    await auth.api.signUpEmail({
        body: { name, email, password },
        headers: await headers()
    })

    redirect("/")
}

export async function signOutAction() {
    await auth.api.signOut({
        headers: await headers()
    })

    redirect("/sign-in");
}