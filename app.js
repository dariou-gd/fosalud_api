import express from "express"
import loginCustomers from "./src/routes/loginCustomers.js"
import loginAdmins from "./src/routes/loginAdmins.js"
import registerCustomers from "./src/routes/registerCustomers.js"
import registerAdmins from "./src/routes/registerAdmins.js"
import appointments from "./src/routes/appointments.js"

import cookieParser from "cookie-parser"
import cors from "cors";

const app = express();

//app.use(limiter);

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    //permitir el envío de cookie y credenciales
    credentials: true
}))

app.use(cookieParser());

//Que acepte JSON desde postman
app.use(express.json());

app.use("/api/loginCustomers", loginCustomers);
app.use("/api/loginAdmins", loginAdmins);
app.use("/api/registerCustomers", registerCustomers);
app.use("/api/registerAdmins", registerAdmins);
app.use("/api/appointments", appointments);

export default app;