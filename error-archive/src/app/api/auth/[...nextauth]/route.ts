import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials: any) {
        await dbConnect();
        
        const user = await User.findOne({ email: credentials.email });
        if (!user) throw new Error("Email tidak terdaftar");

        if (!user.password) {
          throw new Error("Akun ini terdaftar via Google. Silakan klik 'Sign in with Google'.");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) throw new Error("Password salah");

        return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
      }
    }),
  ],
  callbacks: {
    async signIn({ user, account }: any) {
      if (account?.provider === 'google') {
        try {
          await dbConnect();
          const existingUser = await User.findOne({ email: user.email });
          if (!existingUser) {
            await User.create({
              email: user.email,
              name: user.name,
              image: user.image,
              role: 'developer',
            });
          }
          return true;
        } catch (error) {
          console.error('Error saat menyimpan user:', error);
          return false;
        }
      }
      return true;
    },
    async session({ session }: any) {
      await dbConnect();
      if (session.user) {
        const sessionUser = await User.findOne({ email: session.user.email });
        if (sessionUser) {
          session.user.id = sessionUser._id.toString();
          session.user.role = sessionUser.role;
        }
      }
      return session;
    },
  },
  pages: {
    signIn: '/login', 
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };