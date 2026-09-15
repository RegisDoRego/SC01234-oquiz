// Échantillonnage (seeding)

import { Role } from "../../generated/prisma/enums.ts";
import { prisma } from "./index.ts";
import argon2 from "argon2";

// Users
await prisma.user.createMany({
  data: [
    {
      firstname: "Alice",
      lastname: "Oclock",
      email: "alice@oclock.io",
      // password: "Passw0rd!", // FIXED
      password: await argon2.hash("Password!1234"),
      role: Role.admin
    },
    {
      firstname: "Bob",
      lastname: "Oclock",
      email: "bob@oclock.io",
      // password: "Passw0rd!", // FIXED
      password: await argon2.hash("Password!1234"),
    },
  ],
});

// Levels
await prisma.level.createMany({
  data: [
    { name: "facile" },
    { name: "moyen" },
    { name: "difficile" }
  ]
});

console.log(`📊 Échantillonnage effectué avec succès.`);
