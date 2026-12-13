module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define('goods', {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    certificate: {
      type: Sequelize.STRING(40)
    },
    country: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });

  return Goods;
};