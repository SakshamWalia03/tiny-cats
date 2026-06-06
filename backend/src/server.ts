import "dotenv/config";
import app from "./app.ts";
import connectDb from './config/db.ts'

let port = process.env.PORT;

await connectDb();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
