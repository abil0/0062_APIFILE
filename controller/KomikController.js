const db_require('../models');

const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAll(req, res) {
    try {
        const komik = await komik.findAll({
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
    }};

    return res.status(200).json(komik);

} cacth (error) {
    return res.status(500).json({ message: eror.message 
    });
}
}

async function getById(req, res) {
    try {
        const{
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_id
        } = req.body;

        const penulis = await
    penulis.findByPk(penulis_id);
    if(!penulis){
        return res.status(404).json({
            message: "penulis tidak ditemukan."
        });
    }


