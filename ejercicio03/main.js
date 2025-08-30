const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    const { method, url } = req;

    if (url === "/estudiantes" && method === "GET") {
        res.statusCode = 200;
        res.end(JSON.stringify(repo.getAll()));
    }

    else if (url.startsWith("/estudiantes/") && method === "GET") {
        const id = parseInt(url.split("/")[2]);
        const estudiante = repo.getById(id);

        if (estudiante) {
            res.statusCode = 200;
            res.end(JSON.stringify(estudiante));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
    }

    else if (url === "/estudiantes" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));

        req.on("end", () => {
            try {
                const datos = JSON.parse(body);
                const nuevoEstudiante = repo.create(datos);
                
                if (!nuevoEstudiante) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ 
                        error: "Datos inválidos",
                        mensaje: "Los campos name, email, phone, course y enrollmentNumber son obligatorios"
                    }));
                    return;
                }

                res.statusCode = 201;
                res.end(JSON.stringify(nuevoEstudiante));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    else if (url.startsWith("/estudiantes/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";

        req.on("data", chunk => (body += chunk));

        req.on("end", () => {
            try {
                const datos = JSON.parse(body);
                const actualizado = repo.update(id, datos);

                if (actualizado) {
                    res.statusCode = 200;
                    res.end(JSON.stringify(actualizado));
                } else {
                    res.statusCode = 404;
                    res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
                }
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    else if (url.startsWith("/estudiantes/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2]);
        const eliminado = repo.remove(id);

        if (eliminado) {
            res.statusCode = 200;
            res.end(JSON.stringify(eliminado));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
    }
else if (url === "/estudiantes/status" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));

    req.on("end", () => {
        try {
            const { status } = JSON.parse(body);
            
            if (!status) {
                res.statusCode = 400;
                res.end(JSON.stringify({ 
                    error: "Datos inválidos",
                    mensaje: "El campo status es requerido"
                }));
                return;
            }

            const estudiantes = repo.getAll();
            const estudiantesFiltrados = estudiantes.filter(e => e.status === status);
            
            res.statusCode = 200;
            res.end(JSON.stringify({
                status: status,
                total: estudiantesFiltrados.length,
                estudiantes: estudiantesFiltrados
            }));
        } catch (error) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: "JSON inválido" }));
        }
    });
}


else if (url === "/estudiantes/grade" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));

    req.on("end", () => {
        try {
            const { grade } = JSON.parse(body);
            
            if (grade === undefined) {
                res.statusCode = 400;
                res.end(JSON.stringify({ 
                    error: "Datos inválidos",
                    mensaje: "El campo grade es requerido"
                }));
                return;
            }

            const estudiantes = repo.getAll();
            const estudiantesFiltrados = estudiantes.filter(e => e.grade === grade);
            
            res.statusCode = 200;
            res.end(JSON.stringify({
                grade: grade,
                total: estudiantesFiltrados.length,
                estudiantes: estudiantesFiltrados
            }));
        } catch (error) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: "JSON inválido" }));
        }
    });
}

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Ruta no encontrada" }));
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});