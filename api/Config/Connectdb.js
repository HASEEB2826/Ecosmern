import mongoose from "mongoose";

const Connectdb = async () => {
  await mongoose.connection.on("connected", () => {
    console.log("Connected");
  });

  await mongoose.connect(process.env.MONGODB_CONNECT).then(() => {
    console.log("Mongodb is running");
  });
};

export default Connectdb;
