const dbConfig = require('../config/db.config.js');

const Sequelize = require('sequelize');
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.goodsGroup = require('./goods-group.model.js')(sequelize, Sequelize);
db.goods = require('./goods.model.js')(sequelize, Sequelize);
db.priceList = require('./price-list.model.js')(sequelize, Sequelize);
db.priceListItem = require('./price-list-item.model.js')(sequelize, Sequelize);
db.sale = require('./sale.model.js')(sequelize, Sequelize);
db.saleItem = require('./sale-item.model.js')(sequelize, Sequelize);

// группа товаров -> товары
db.goodsGroup.hasMany(db.goods, { foreignKey: { name: 'goodsGroupId', allowNull: false } });
db.goods.belongsTo(db.goodsGroup, { foreignKey: { name: 'goodsGroupId', allowNull: false } });

// список цен -> продажи
db.priceList.hasMany(db.sale, { foreignKey: { name: 'priceListId', allowNull: false } });
db.sale.belongsTo(db.priceList, { foreignKey: { name: 'priceListId', allowNull: false } });

// список цен -> товары в списке цен
db.priceList.hasMany(db.priceListItem, { foreignKey: 'priceListId' });
db.priceListItem.belongsTo(db.priceList, { foreignKey: 'priceListId' });

// товар -> товары в списке цен
db.goods.hasMany(db.priceListItem, { foreignKey: 'goodsId' });
db.priceListItem.belongsTo(db.goods, { foreignKey: 'goodsId' });

// продажа -> товары в продаже
db.sale.hasMany(db.saleItem, { foreignKey: 'saleId' });
db.saleItem.belongsTo(db.sale, { foreignKey: 'saleId' });

// товар -> товары в продаже
db.goods.hasMany(db.saleItem, { foreignKey: 'goodsId' });
db.saleItem.belongsTo(db.goods, { foreignKey: 'goodsId' });

module.exports = db;