const bodyParser = require('body-parser');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

//middlewares
app.use(bodyParser.json());
app.use(cors());
app.use(express.json());

//routes
app.use("/api/meals", require('./routes/meal-routes'));

app.get('/', (req, res) => {
    res.send('MealDB application is running');
    console.log("started");
});
//server start
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});