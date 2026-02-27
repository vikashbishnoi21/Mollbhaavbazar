import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`BasketCheck API running on http://localhost:${port}`);
});
