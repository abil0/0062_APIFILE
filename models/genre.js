module.exports = (sequelize, DataTypes) => {
    const Genre = sequelize.define('Genre', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
        },
        deskripsi: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: "genre",
        timestamps: true
    });

    Genre.associate = (models) => {
        // genre bisa dimiliki banyak komik (many-to-many)
        Genre.belongsToMany(models.Komik, {
            through: 'KomikGenre',
            foreignKey: 'genre_id',
            otherKey: 'komik_id',
            as: 'komiks'
        });
    };

    return Genre;
};
