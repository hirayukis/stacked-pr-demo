import app from "./app";

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, () => {
  console.log(`Shopping Assistant running at http://localhost:${PORT}`);
});
