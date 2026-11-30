const express = require('express');
const db = require('./models');

const komikController = require('./controller/KomikController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes Komik
app.get('/komik', komikController.getAll);
app.get('/komik/:id', komikController.getById);
app.post('/komik', komikController.create);
app.put('/komik/:id', komikController.update);

db.sequelize.sync({ alter: false }).then(() => {
    app.listen(PORT, () => {
        console.log(`Server berjalan di port ${PORT}`);
    });
}).catch((err) => {
    console.error('Gagal koneksi ke database:', err);
});
