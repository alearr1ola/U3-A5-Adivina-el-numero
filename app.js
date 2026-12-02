const express = require("express");

const app = express();
app.use(express.json());

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let siguienteId = partidas.length + 1;

app.post("/partidas", (req, res) => {
    const jugador = req.body ? req.body.jugador : undefined;

    if (typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ mensaje: "El campo jugador es obligatorio" });
    }

    const nuevaPartida = {
        id: siguienteId++,
        jugador: jugador.trim(),
        numeroSecreto: Math.floor(Math.random() * 10) + 1,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

app.get("/partidas", (req, res) => {
    res.status(200).json(partidas);
});

app.post("/adivinar/:id", (req, res) => {
    const id = Number(req.params.id);
    const partida = partidas.find((p) => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "La partida ya está finalizada" });
    }

    const numero = req.body ? req.body.numero : undefined;

    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "El número debe ser un entero entre 1 y 10" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            intentos: partida.intentos,
            estado: partida.estado,
            ganado: partida.ganado
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            intentos: partida.intentos,
            estado: partida.estado,
            ganado: partida.ganado
        });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    res.status(200).json({
        mensaje: "¡Felicidades, adivinaste el número!",
        intentos: partida.intentos,
        estado: partida.estado,
        ganado: partida.ganado
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000");
});
