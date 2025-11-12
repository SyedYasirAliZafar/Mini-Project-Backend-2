import express from 'express'
import expressSession from 'express-session'
import flash from 'connect-flash'
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import cookieParser from 'cookie-parser';
import { DB } from './config/mongoose-connection.config.js';
import ownersRouter from './routes/ownersRouter.js'
import usersRouter from './routes/usersRouter.js'
import productsRouter from './routes/productsRouter.js'
import indexRouter from './routes/indexRouter.js'
import dotenv from 'dotenv';

dotenv.config()

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(
  expressSession({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET,
  })
)
app.use(flash())


app.use("/", indexRouter);
app.use("/owners", ownersRouter)
app.use("/users", usersRouter)
app.use("/products", productsRouter)



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
