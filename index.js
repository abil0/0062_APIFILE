const express = require('express');
const db = require('./models');

const komikController = require('./controller/KomikController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes Komik
app.get('/komik', komikController.getAll);         // GET semua komik
app.get('/komik/:id', komikController.getById);    // GET komik by ID
app.post('/komik', komikController.create);         // POST tambah komik
app.put('/komik/:id', komikController.update);      // PUT update komik

db.sequelize.sync({ alter: false }).then(() => {
    app.listen(PORT, () => {
        console.log(`Server berjalan di port ${PORT}`);
        console.log(`API tersedia di http://localhost:${PORT}/komik`);
    });
}).catch((err) => {
    console.error('Gagal koneksi ke database:', err);
});
