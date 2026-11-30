module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define('Komik', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        judul: {
            type: DataTypes.STRING,
            allowNull: false
        },
        sinopsis: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        tahun_terbit: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        gambar: {
            type: DataTypes.STRING,
            allowNull: true
        },
        penulis_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'komik',
        timestamps: true
    });

    Komik.associate = (models) => {
        // komik dimiliki oleh satu penulis
        Komik.belongsTo(models.Penulis, {
            foreignKey: 'penulis_id',
            as: 'penulis'
        });
        // komik bisa punya banyak genre (many-to-many)
        Komik.belongsToMany(models.Genre, {
            through: 'KomikGenre',
            foreignKey: 'komik_id',
            otherKey: 'genre_id',
            as: 'genres'
        });
    };

    return Komik;
};
