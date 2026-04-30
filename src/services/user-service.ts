import { db } from "../db";
import { users } from "../db/schemas/users";
import { eq } from "drizzle-orm";

export const registerUser = async ({ name, email, password }: any) => {
  // 1. Cek email
  const existingUser = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // 2. Hash password (menggunakan bun:password)
  const hashedPassword = await Bun.password.hash(password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  // 3. Insert ke database
  await db.insert(users).values({
    name,
    email,
    password: hashedPassword,
  });

  return { message: "User created successfully" };
};
