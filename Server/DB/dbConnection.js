import mongoose from "mongoose";
const MONGO_URL = process.env.MONGO_URL;
let isConnected = false;
async function DBConnection() {
  if (isConnected) {
    console.log("<------------DB is Already Connected------------>")
    return
  };
  try {
    const connect = await mongoose.connect(MONGO_URL);
    isConnected = connect.connections[0].readyState;
    console.log("<------------DB Connected Seccussfuly------------>")
  } catch (err) {
    console.log(err)
  }
}
export default DBConnection;
