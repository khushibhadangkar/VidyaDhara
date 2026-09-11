import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), '..', 'database', 'users.json');
    const alternatePath = path.join(process.cwd(), 'database', 'users.json');
    
    let fileContents;
    if (fs.existsSync(filePath)) {
      fileContents = fs.readFileSync(filePath, 'utf8');
    } else if (fs.existsSync(alternatePath)) {
      fileContents = fs.readFileSync(alternatePath, 'utf8');
    } else {
      throw new Error("Users database not found");
    }
    
    const data = JSON.parse(fileContents);
    return NextResponse.json({ success: true, users: data.users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users.' },
      { status: 500 }
    );
  }
}
