import { NextRequest, NextResponse } from "next/server";

// Define the user interface
interface CreateUserRequest {
  name: string;
  surname: string;
  age: number;
  email: string;
  password: string;
  phone: string;
}

// POST endpoint for user creation
export async function POST(request: NextRequest) {
  try {
    const body: CreateUserRequest = await request.json();

    // Validate required fields
    const { name, surname, age, email, password, phone } = body;

    if (!name || !surname || !age || !email || !password || !phone) {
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
    if (age < 0 || age > 150) {
      return NextResponse.json({ error: "Invalid age value" }, { status: 400 });
    }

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

    // For now, we'll simulate a successful user creation
    const newUser = {
      id: Date.now(), // Generate a unique ID
      name,
      surname,
      age,
      email,
      phone,
      createdAt: new Date().toISOString(),
      // Note: In real implementation, password should be hashed and not returned
    };

    // Simulate database operation delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        message: "User created successfully",
        user: newUser,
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
