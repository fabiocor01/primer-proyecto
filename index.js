const express = require("express");
const app = express();
const Port = 3123;


app.use(express.json());

let participantes = [
    { id: 1, nombre: "Laura Ortega",   email: "laucor04@gmail.com",   telefono: "3018904561" },
    { id: 2, nombre: "Fabio Ruiz", email: "fabcor@gmail.com", telefono: "3155678900" },
    { id: 3, nombre: "Juan Pablo Cortina", email: "juanpi@gmail.com",  telefono: "3135609091" }
];


app.get("/participantes",(req, res) => {
    return res.json(participantes);

    

});

app.post("/participantes", (req, res) =>{
    let crearparticipante = {
        id: participantes.length + 1,
        nombre: req.body.nombre,
        email: req.body.email,
        telefono: req.body.telefono
    };
    
   participantes.push(crearparticipante);

    return res.status(200).json(crearparticipante);
});

app.put("/participantes/:id", (req, res) =>{
    const id = Number(req.params.id);
    const {nombre, email, telefono} = req.body;
    

    const  participante = participantes.find(t => t.id === id);
    if (!participante) return res.status(404).json({error: "Participante no existente"});

    if (nombre) participante.nombre = nombre;
    if (email) participante.email = email;
    if (telefono) participante.telefono = telefono;

    const fs = require("fs");
    fs.writeFileSync("participantes.json", JSON.stringify(participantes, null, 2));

    return res.json(participante);

});

app.delete("/participantes/:id", (req, res)=>{
    const id = Number(req.params.id);


    const indiceParticipante = participantes.findIndex(item => item.id === id);
    if(indiceParticipante === -1){
        return res.status(404).json({error: "Participante no existente"})
    }

    
    participantes.splice(indiceParticipante, 1);

    const fs = require("fs");
    fs.writeFileSync("participantes.json", JSON.stringify(participantes, null, 2));

    return res.json({mensaje: "Participante eliminado correctamente" });
})

app.get ("/", (req, res) => {
    return res.send(`
        <h1> API -> Registro de Participantes</h1>
        <p>Bienvenido. Usa las siguientes rutas:</p>
        <ul>
            <li><b>GET</b> /participantes -> Listar todos los participantes</li>
            <li><b>POST</b> /participantes -> Registrar un nuevo participante</li>
            <li><b>PUT</b> /participantes/:id -> Editar un participante</li>
            <li><b>DELETE</b> /participantes/:id -> Eliminar un participante</li>
        </ul>
    `);
});



app.listen(Port, () => {
    console.log(`Servidor escuchando en http://localhost:${Port}`);
});