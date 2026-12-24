module.exports = app => {
  const ctrl = require('../controllers/goods.controller.js');
  const router = require('express').Router();

  // Create a new Goods
  router.post('/', ctrl.create);

  // Retrieve all Goods
  router.get('/', ctrl.findAll);

  // Custom raw query routes
  router.get('/country/:country', ctrl.getGoodsByCountry);
  router.get('/group/:groupId', ctrl.getGoodsByGroup);
  router.get('/:id/goodsgroupname', ctrl.getGoodsGroupName);
  router.get('/:id/goodsgroup', ctrl.getGoodsGroup);
  router.get('/:id/withgroup', ctrl.getGoodsWithGroup);
  // Retrieve a single Goods
  router.get('/:id', ctrl.findOne);

  // Update a Goods
  router.put('/:id', ctrl.update);

  // Delete a Goods
  router.delete('/:id', ctrl.delete);

  // Delete all Goods
  router.delete('/', ctrl.deleteAll);

  app.use('/api/goods', router);
  console.log('router for /api/goods initialized');
};