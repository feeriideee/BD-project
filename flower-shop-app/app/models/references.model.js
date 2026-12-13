module.exports = (db) => {
    // GoodsGroup references
  db.goodsGroup.belongsTo(db.goodsGroup, { foreignKey: 'baseGoodsGroup' });

  // Goods references
  db.goodsGroup.hasMany(db.goods, { foreignKey: { name: 'goodsGroupId', allowNull: false } });
  db.goods.belongsTo(db.goodsGroup, { foreignKey: { name: 'goodsGroupId', allowNull: false } });

};
