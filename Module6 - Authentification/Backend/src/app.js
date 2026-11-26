const express = require('express');
const authRoutes = require('./routes/auth.routes')
const postRoutes = require('./routes/post.routes')
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());
// cookie parser must be used above the api route object as we are dealing with them here in the routes

// "/api/auth" is the prefix here. It indicates, using whatever apis specified in the route file (authRoute) to be used, just like how we simply call apis directly with app, eg app.post("..",...). The "/api/auth" is just a popular naming convention for a prefix when describing authentification apis

app.use("/api/auth", authRoutes)
app.use("/api/posts", postRoutes)

module.exports = app; 