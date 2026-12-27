const express = require("express");
const app = express();
app.use(express.json());
//post method
app.post("/square", (req, res) => {
    let { m, n, c } = req.body;

    if (m == n || n == c || m == c) {
        res.send("Mass Maharaja Number");
    }
    else {
        res.send("Not a Mass Maharaja Number");
    }

});

app.listen(3000, () => {
    console.log("Server successfully running at port number 3000");
});
