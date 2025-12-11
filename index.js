import app from "./app.js";
const PORT = 3000;


// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

app.listen(PORT,'192.9.200.132', () => {
  console.log(`Server running on http://192.9.200.132:${3000}`);
});


// ✅ Graceful shutdown
const shutdown = async () => {
  console.log("\n🛑 Shutting down gracefully...");

  // Close Prisma connection
  await prisma.$disconnect();

  // Close HTTP server
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
};

// Catch termination signals
process.on("SIGINT", shutdown);   // Ctrl+C
process.on("SIGTERM", shutdown);  // Kill signal (used in cloud/docker)