export const config = {
    port: parseInt(process.env.PORT || "3000", 10),
    dbURL: process.env.DATABASE_URL ??
    "postgres://postgres:randompassword@localhost:5432/oquiz",
};