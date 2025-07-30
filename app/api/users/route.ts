import { NextRequest, NextResponse } from "next/server";
import DOMPurify from "dompurify";
import formidable from "formidable";

export const config = {
  api: {
    bodyParser: false,
  },
};

// Define the user interface
interface CreateUserRequest {
  name: string;
  surname: string;
  email: string;
  password: string;
  phone: string;
  description: string;
  image: string;
}

// POST endpoint for user creation
export async function POST(request: NextRequest) {
  await new Promise((resolve, reject) => {
    const form = formidable({ multiples: false });
    form.parse(request as any, (error, fields, files) => {
      if (error) {
        reject(error);
      } else {
        resolve("recieved file");
        console.log("files", files.image);
        return resolve(
          NextResponse.json(
            {
              message: "recieved file",
              file: files.image,
            },
            { status: 200 },
          ),
        );
      }
    });
  });
  try {
    const body: CreateUserRequest = await request.json();
    console.log("body", body);

    // Validate required fields
    const { name, surname, email, password, phone, description, image } = body;

    if (!name || !surname || !email || !password || !phone || !description) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    // Validate email format (basic validation)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    // Validate age

    // Validate phone number (basic validation for Georgian format)
    const phoneRegex = /^(\+995|995)?[5-9]\d{8}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
      return NextResponse.json(
        { error: "Invalid phone number format" },
        { status: 400 },
      );
    }

    // Validate password strength (minimum 6 characters)
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 },
      );
    }

    // TODO: Here you would typically:
    // 1. Hash the password using bcrypt or similar
    // 2. Check if user already exists in database
    // 3. Save user to database
    // 4. Generate JWT token or session
    // const sanitizedName = DOMPurify.sanitize(name.trim());
    // const sanitizedSurname = DOMPurify.sanitize(surname.trim());
    // const sanitizedEmail = DOMPurify.sanitize(email.trim());
    // const sanitizedPhone = DOMPurify.sanitize(phone.trim());
    // const sanitizedPassword = DOMPurify.sanitize(password.trim());
    // const sanitizedDescription = DOMPurify.sanitize(description);
    // const sanitizedImage = DOMPurify.sanitize(image.trim());
    if (body.image === undefined) {
      return NextResponse.json({ error: "no image bruh" });
    }

    console.log("body.image", body.image);

    // For now, we'll simulate a successful user creation
    const newUser = {
      name: body.name,
      surname: body.surname,
      email: body.email,
      password: body.password,
      phone: body.phone,
      description: body.description,
      image: body.image,
      // Note: In real implementation, password should be hashed and not returned
    };

    // Simulate database operation delay
    // await new Promise((resolve) => setTimeout(resolve, 500));
    const res0 = await fetch("http://localhost:3000/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });
    console.log("res0", res0);

    return NextResponse.json(
      {
        message: "aha",
        user: "oho",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Mock user data
const mockUser = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  avatar: "https://i.pravatar.cc/150?img=3",
  createdAt: new Date().toISOString(),
};

export async function GET(request: NextRequest) {
  // In a real app, you would authenticate and fetch the current user
  return NextResponse.json(mockUser);
}
