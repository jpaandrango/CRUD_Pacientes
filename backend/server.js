const express =
    require("express");

const cors =
    require("cors");

const sqlite3 =
    require("sqlite3").verbose();

const app = express();

app.use(cors());
app.use(express.json());

const db =
    new sqlite3.Database(
        "./database.db"
    );

db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS pacientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nombre_completo TEXT NOT NULL,

      edad INTEGER NOT NULL
        CHECK(
            edad > 0
            AND edad <= 120
        ),

      correo_electronico TEXT NOT NULL UNIQUE
        CHECK(correo_electronico LIKE '%_@_%._%'),

      fecha_nacimiento TEXT NOT NULL
        CHECK (
            fecha_nacimiento GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
        ),

      tipo_sangre TEXT NOT NULL
        CHECK(
          tipo_sangre IN (
            'O+',
            'O-',
            'A+',
            'A-',
            'B+',
            'B-',
            'AB+',
            'AB-'
          )
        )
    )
  `);
});

app.get(
    "/pacientes",
    (req, res) => {
        db.all(
            "SELECT * FROM pacientes",
            [],
            (err, rows) => {
                if (err)
                    return res
                        .status(500)
                        .json(err);

                res.json(rows);
            }
        );
    }
);

app.post("/pacientes", (req, res) => {
    const {
        nombre_completo,
        edad,
        correo_electronico,
        fecha_nacimiento,
        tipo_sangre,
    } = req.body;

    db.run(
        `
      INSERT INTO pacientes
      (
        nombre_completo,
        edad,
        correo_electronico,
        fecha_nacimiento,
        tipo_sangre
      )
      VALUES (?, ?, ?, ?, ?)
    `,
        [
            nombre_completo,
            edad,
            correo_electronico,
            fecha_nacimiento,
            tipo_sangre,
        ],
        function (err) {
            if (err)
                return res.status(500).json(err);

            res.json({
                id: this.lastID,
            });
        }
    );
});

app.put("/pacientes/:id", (req, res) => {
    const {
        nombre_completo,
        edad,
        correo_electronico,
        fecha_nacimiento,
        tipo_sangre,
    } = req.body;

    db.run(
        `
      UPDATE pacientes
      SET
      nombre_completo=?,
      edad=?,
      correo_electronico=?,
      fecha_nacimiento=?,
      tipo_sangre=?
      WHERE id=?
    `,
        [
            nombre_completo,
            edad,
            correo_electronico,
            fecha_nacimiento,
            tipo_sangre,
            req.params.id,
        ],
        function (err) {
            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Actualizado",
            });
        }
    );
});

app.delete(
    "/pacientes/:id",
    (req, res) => {
        db.run(
            "DELETE FROM pacientes WHERE id=?",
            [req.params.id],
            function (err) {
                if (err)
                    return res
                        .status(500)
                        .json(err);

                res.json({
                    message:
                        "Eliminado",
                });
            }
        );
    }
);

app.listen(3000, () => {
    console.log(
        "Servidor ejecutándose en puerto 3000"
    );
});