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

export const getUserByToken = async (token: string) => {
  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
    columns: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user;
};

export const logoutUser = async (token: string) => {
  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
  });

  if (!user) {
    throw new Error("Unauthorized");
  }

  await db.update(users)
    .set({ token: null })
    .where(eq(users.id, user.id));

  return { data: "OK" };
};
