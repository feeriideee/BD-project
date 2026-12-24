const dbConfig = require('../config/db.config.js');

const Sequelize = require('sequelize');
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  define: {
    underscored: true,
  },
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

require('./references.model.js')(db);

module.exports = db;