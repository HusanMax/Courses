const { log } = require("console")
const experss = require("express")
const connectDB = require("./config/db")
const ProductRoutes = require("./routes/productRoutes")

require("dotenv").config()

const app = experss()

connectDB()

app.use(experss.json())

app.use("/", ProductRoutes)

app.listen(process.env.PORT, () => {
    console.log("Server ishlayapti");
})