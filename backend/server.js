const express = require ('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv').config();
const dns = require('dns');
const port = 5000;

// ← AJOUTER CES 2 LIGNES (FORCER DNS)
dns.setServers(['8.8.8.8', '1.1.1.1']);

//connexion à la base de données
connectDB();

const app = express();


//Middleware pour parser le corps des requêtes en JSON
app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use("/", require("./routes/post_routes"));

//lancer le serveur
app.listen(port , () => console.log("Le serveur à démarré au port " + port))