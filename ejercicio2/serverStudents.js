const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3001;

// Helper para calcular el promedio
handlebars.registerHelper('promedio', function(nota1, nota2, nota3) {
    return ((nota1 + nota2 + nota3) / 3).toFixed(2);
});

// Helper para comparación mayor que
handlebars.registerHelper('gt', function(a, b) {
    return Number(a) > Number(b);
});

const server = http.createServer((req, res) => {
    if (req.url === "/students") {
        const filePath = path.join(__dirname, "vistas", "students.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            const template = handlebars.compile(templateData);

            const data = {
                title: "Notas de Estudiantes",
                pageTitle: "Registro de Notas",
                estudiantes: [
                    { 
                        id: 1, 
                        nombre: "Ana García", 
                        curso: "Desarrollo Web",
                        nota1: 18,
                        nota2: 17,
                        nota3: 19
                    },
                    { 
                        id: 2, 
                        nombre: "Luis Pérez", 
                        curso: "Base de Datos",
                        nota1: 15,
                        nota2: 16,
                        nota3: 14
                    },
                    { 
                        id: 3, 
                        nombre: "María Torres", 
                        curso: "JavaScript",
                        nota1: 20,
                        nota2: 18,
                        nota3: 19
                    },
                    { 
                        id: 4, 
                        nombre: "Pedro Ramírez", 
                        curso: "Node.js",
                        nota1: 16,
                        nota2: 15,
                        nota3: 17
                    }
                ]
            };

            const html = template(data);

            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.statusCode = 200;
            res.end(html);
        });
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end("<h1>404 Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});