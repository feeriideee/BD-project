// Этап 2.2: Модель списка цен добавлена
module.exports = (db) => {
    // GoodsGroup references
  db.goodsGroup.belongsTo(db.goodsGroup, { foreignKey: 'baseGoodsGroup' });

  // Goods references
  db.goodsGroup.hasMany(db.goods, { foreignKey: { name: 'goodsGroupId', allowNull: false } });
  db.goods.belongsTo(db.goodsGroup, { foreignKey: { name: 'goodsGroupId', allowNull: false } });

  // PriceListItem references
  db.priceList.hasMany(db.priceListItem, { foreignKey: 'priceListId' });
  db.priceListItem.belongsTo(db.priceList, { foreignKey: 'priceListId' });
  db.goods.hasMany(db.priceListItem, { foreignKey: 'goodsId' });
  db.priceListItem.belongsTo(db.goods, { foreignKey: 'goodsId' });

    // Sale references
  db.priceList.hasMany(db.sale, { foreignKey: { name: 'priceListId', allowNull: false } });
  db.sale.belongsTo(db.priceList, { foreignKey: { name: 'priceListId', allowNull: false } });

    // SaleItem references
  db.sale.hasMany(db.saleItem, { foreignKey: 'saleId' });
  db.saleItem.belongsTo(db.sale, { foreignKey: 'saleId' });
  db.goods.hasMany(db.saleItem, { foreignKey: 'goodsId' });
  db.saleItem.belongsTo(db.goods, { foreignKey: 'goodsId' });

};
