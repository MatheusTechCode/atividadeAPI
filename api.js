const express = require("express");
const app = express();


app.get("/:nome", (req, res) => {
    const { nome } = req.params;

    res.status(200).json({
        mensagem: `seja bem vindo ${nome}`
    });
});


app.listen(3006, () => {
    console.log("servidor on junio junior Matheus Freitas Rocha");
});