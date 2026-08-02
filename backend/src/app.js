import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import nearbyRouter from "./routes/nearby.routes.js";

const app = express();

app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))
app.use(cookieParser())


//routes import
import userRouter from './routes/user.routes.js'
import sosRouter from './routes/sos.routes.js'
import incidentRouter from './routes/incident.routes.js'
import adminRouter from './routes/admin.routes.js'
import journeyRouter from './routes/journey.routes.js'

console.log("app hit")

app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.originalUrl);
    next();
});

// routes declaration
app.use("/api/v1/users", userRouter)
app.use("/api/v1/sos", sosRouter)
app.use("/api/v1/incidents", incidentRouter)
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/nearby", nearbyRouter)
app.use("/api/v1/journey", journeyRouter)

// http://localhost:8000/api/v1/users/register


export {app}