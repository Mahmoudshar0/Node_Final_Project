import app from "./source.js";
import DBConnection from "./DB/dbConnection.js";

DBConnection();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`<------------ Server is Running on Port http://localhost:${PORT} ------------>`)
})
