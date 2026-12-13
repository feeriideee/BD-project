module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define('sale', {
    saleDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    issueTime: {
      type: Sequelize.TIME,
      allowNull: false
    },
    paymentTime: {
      type: Sequelize.TIME
    },
    receiptTime: {
      type: Sequelize.TIME
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: 'оформлена'
    },
    discountPercent: {
      type: Sequelize.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0,
      validate: { min: 0, max: 100 }
    }
  });

  return Sale;
};