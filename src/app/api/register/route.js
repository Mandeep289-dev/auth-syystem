import { NextResponse } from 'next/server'
import { connectMongoDB } from '../../../../lib/mongodb';
import User from '../../../../models/user';
import bcrypt from 'bcryptjs'

export async function POST(req) {
    try {
        const { name, email, password } = await req.json();
        const hashedPassword = await bcrypt.hash(password, 10);

        // Connect DB
        await connectMongoDB();

        // Create User
        await User.create({ name, email, password: hashedPassword });

        return NextResponse.json(
            { message: "User registered." },
            { status: 201 }
        );

    } catch (error) {
        // Console pe full error
        console.error("❌ Registration Error:", error);

        return NextResponse.json(
            {
                message: "An error occurred while registering the user.",
                error: error.message || "Unknown error",
                stack: process.env.NODE_ENV === "development" ? error.stack : undefined
            },
            { status: 500 }
        );
    }
}
