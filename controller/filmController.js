const connection = require("../data/db")

function index(req, res) {
    console.log("entrato nell'index")

    const sql = "SELECT * FROM movies;"
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                error: "Database query failed"
            })
        }

        const films = results.map(film => {
            return {
                ...film,
                image: req.imagePath + film.image
            }
        })

        res.json(films)
    })
}

function show(req, res) {
    console.log("entrato nello show")

    const { id } = req.params;

    const sql = "SELECT * FROM movies WHERE id = ?"

    connection.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message,
                message: "Database query failed"
            })
        }

        const film = results[0];

        if (!film) {
            return res.status(404).json({
                message: "Film not found"
            })
        }

        const reviewSQL = "SELECT * FROM reviews WHERE movie_id = ? "

        console.log("fortunato?")

        connection.query(reviewSQL, [id], (err, reviewResults) => {
            if (err) {
                return res.status(500).json({
                    error: err.message,
                    message: "Database query failed"
                })
            }

            if (reviewResults) {
                film.reviews = reviewResults;
            }

            console.log("fortunato?2")


            res.json({
                ...film,
                image: req.imagePath + film.image
            });
            console.log("fortunato?3")

        })

    })
}

module.exports = { index, show }