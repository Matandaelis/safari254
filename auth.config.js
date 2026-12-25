import routes from "@/data/routes.json";

const authConfig = {
  secret:
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    "matson-safaris-secure-auth-secret-key-3264f897f897e9821a",
  trustHost: true,
  pages: {
    signIn: routes.login.path,
  },
  providers: [],
};

export default authConfig;
