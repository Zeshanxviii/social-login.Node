import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";




passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            callbackURL: 'http://localhost:3000/auth/google/callback',
        },
        (accessToken, refreshToken, profile, done) => {
            // Here you get user data
            return done(null, profile);
        }
    )
);

console.log("Callback URL:", "http://localhost:3000/auth/google/callback");
console.log("CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);

passport.serializeUser((user, done) => {
    done(null, user);
});

passport.deserializeUser((user: any, done) => {
    done(null, user);
});

export default passport;