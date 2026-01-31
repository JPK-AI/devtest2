import NextAuth from "next-auth";
// import GitHub from "next-auth/providers/github";
// import Google from "next-auth/providers/google";
// import Credentials from "next-auth/providers/credentials";

/**
 * NextAuth.js Configuration
 *
 * Add your authentication providers here.
 * See: https://authjs.dev/getting-started/providers
 *
 * Example providers:
 *
 * GitHub({
 *   clientId: process.env.GITHUB_ID,
 *   clientSecret: process.env.GITHUB_SECRET,
 * }),
 *
 * Google({
 *   clientId: process.env.GOOGLE_CLIENT_ID,
 *   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
 * }),
 *
 * Credentials({
 *   credentials: {
 *     email: { label: "Email", type: "email" },
 *     password: { label: "Password", type: "password" },
 *   },
 *   authorize: async (credentials) => {
 *     // Add your authentication logic here
 *     return null;
 *   },
 * }),
 */

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        // Add your providers here
    ],
    secret: process.env.AUTH_SECRET,
    pages: {
        signIn: "/login",
        // signOut: "/logout",
        // error: "/auth/error",
        // verifyRequest: "/auth/verify",
        // newUser: "/register",
    },
    callbacks: {
        // Customize session data
        // session: async ({ session, token }) => {
        //   return session;
        // },
        // Control access to pages
        // authorized: async ({ auth }) => {
        //   return !!auth;
        // },
    },
});
