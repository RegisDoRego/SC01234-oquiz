export const config = {
  port: parseInt(process.env.PORT ?? "3000", 10), // https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
  dbUrl:
    process.env.DATABASE_URL ??
    "postgresql://oquiz:oquiz@localhost:5432/oquiz?schema=public",
};
