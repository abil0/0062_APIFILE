const db = require('../models');

const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAll(req, res) {
    try {
        const komikList = await komik.findAll({
            include: [
                {
                    model: penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: genre,
                    as: "genres",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json(komikList);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function getById(req, res) {
    try {
        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_id
        } = req.body;

        const penulisData = await penulis.findByPk(penulis_id);
        if (!penulisData) {
            return res.status(404).json({
                message: "penulis tidak ditemukan."
            });
        }

        return res.status(200).json({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_id
        });
    } catch (error) {
        return res.status(500).json({
             message: error.message 
            });
    }

async function create(req, res) {
    try {
        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body;

        const penulisData = await penulis.findByPk(penulis_id);
        if (!penulisData) {
            return res.status(404).json({
                message: "penulis tidak ditemukan."
            });
        }

        const gambar = req.file
            ? req.file.filename
            : null;

        const komikData = await komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            gambar,
            penulis_id
        });

        if (genre_ids && genre_ids.length > 0) {
            const genres = await genre.findAll({
                where: {
                    id: genre_ids
                }
            });
            await komikData.setGenres(genres);
        }

        const result = await komik.findByPk(komikData.id, {
            include: [
                {
                    model: penulis,
                    as: "penulis"
                },
                {
                    model: genre,
                    as: "genres",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(201).json({
            message: "Komik berhasil ditambahkan.",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


async function update(req, res) {
    try{
        const {id} = req.params;

        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids,
        } = req.body;

        const komik = await komik.findByPk(id);

        if(!komik){
            return res.status(404).json({
                message :"komik tidak ditemukan"
            });
        }
        await komik.update({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id
        });

        if (genre_ids)({
            const genres = await Genre.findAll({
                where: {
                    id:genre_ids
                }
            })
        });
        await komik.setGenre(genres)
    }
    const result = await komik.findByPk(id,{
        include : [{
            model: Penulis,
            as: "penulis"
        },
    {
        model: Genre,
        as:"genre",
        through:{
            attributes:[]
        }
    }
]
    });
}