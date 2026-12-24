import express from "express";
import router from "./router";

const PORT = Number(process.env.PORT ?? 5000);

const app = express();

app.use(router);

app.listen(PORT, () => {
  console.log(`App started on port : http://localhost:${PORT}/`);
  console.log(`App started on port : http://localhost:${PORT}/`);
});
