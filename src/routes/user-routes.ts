import { Elysia, t } from "elysia";
import { registerUser, getUserByToken, logoutUser } from "../services/user-service";

export const userRoutes = new Elysia({ prefix: "/api" })
  .post("/users", async ({ body, set }) => {
    try {
      const result = await registerUser(body);
      return result;
    } catch (error: any) {
      if (error.message === "User already exists") {
        set.status = 400; // Bisa 409 Conflict juga
        return { message: "User already exists" };
      }
      set.status = 500;
      return { message: "Internal Server Error" };
    }
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String(),
      password: t.String(),
    })
  })
  .get("/users/me", async ({ headers, set }) => {
    const authHeader = headers['authorization'];
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      set.status = 401;
      return { error: "Unauthorized" };
    }

    const token = authHeader.split(" ")[1];

    try {
      const user = await getUserByToken(token);
      return { data: user };
    } catch (error: any) {
      set.status = 401;
      return { error: "Unauthorized" };
    }
  })
  .delete("/users/logout", async ({ headers, set }) => {
    const authHeader = headers['authorization'];
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      set.status = 401;
      return { error: "Unauthorized" };
    }

    const token = authHeader.split(" ")[1];

    try {
      const result = await logoutUser(token);
      return result;
    } catch (error: any) {
      set.status = 401;
      return { error: "Unauthorized" };
    }
  });
