const app = require("./src/app");
// taking in the exported "app" instance from the file app.js in the src subfolder in the root

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})

