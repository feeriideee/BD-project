module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define('pricelist', {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    date: {
      type: Sequelize.DATEONLY,
      allowNull: false
    }
  });

  return PriceList;
};