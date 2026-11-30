const db = require('../models');

const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAll(req, res) {
    // Mengambil semua data komik beserta penulis dan genre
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
        const { id } = req.params;

        const komikData = await komik.findByPk(id, {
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

        if (!komikData) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        return res.status(200).json(komikData);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function create(req, res) {
    // Membuat komik baru dengan data dari req.body dan file gambar dari multer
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
                message: "Penulis tidak ditemukan."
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
    // Update data komik berdasarkan id, termasuk genre
    try {
        const { id } = req.params;

        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body;

        const komikData = await komik.findByPk(id);

        if (!komikData) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        await komikData.update({
            judul,
            sinopsis,
            tahun_terbit,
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

        const result = await komik.findByPk(id, {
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

        return res.status(200).json({
            message: "Komik berhasil diupdate.",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { getAll, getById, create, update };


module.exports = { getAll, getById, create, update };