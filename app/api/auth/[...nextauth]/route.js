import { connectToDB } from "@/lib/db";
import NextAuth from "next-auth";
import bcrypt from "bcrypt";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      Credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(Credentials) {
        if (!Credentials?.username || !Credentials?.password) {
          console.log("User Not Found!!");
          return null;
        }

        const db = await connectToDB();
        const [rows] = db.query("SELECT* FROM users WHERE username=?", [
          Credentials.username,
        ]);
        const user = rows[0];

        if (!user) {
          console.log("Invalid Username");
          return null;
        }

        const validPass = await bcrypt.compare(
          Credentials.password,
          user.password
        );
        if (!validPass) {
          console.log("Invaid Password");
          return null;
        }

        return {
          id: user.id,
          username: user.username,
          password: user.password,
        };
      },
    }),
  ],

  session: { strategy: "jwt" },
  pages: {
    signIn: "/",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
