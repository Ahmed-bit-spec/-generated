import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/config/db';
import { Users } from '@/config/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, imageUrl } = body;
    
    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUsers = await db
      .select()
      .from(Users)
      .where(eq(Users.email, email));

    if (existingUsers.length === 0) {
      // Insert new user
      const newUser = await db
        .insert(Users)
        .values({
          name: name || "Aan la garan",
          email: email,
          imageUrl: imageUrl || "",
          subscription: false
        })
        .returning();
      
      return NextResponse.json({ 
        success: true, 
        message: 'User created successfully', 
        user: newUser[0],
        isNewUser: true
      });
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'User already exists', 
      user: existingUsers[0],
      isNewUser: false
    });
    
  } catch (error: any) {
    console.error('Error in check-user API:', error);
    
    // Handle specific database errors
    if (error.code === '23505') { // Unique violation
      return NextResponse.json(
        { success: false, error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Database error', details: error.message },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint for testing
export async function GET() {
  try {
    const allUsers = await db.select().from(Users);
    return NextResponse.json({ 
      success: true, 
      count: allUsers.length,
      users: allUsers 
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
