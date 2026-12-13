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

};
