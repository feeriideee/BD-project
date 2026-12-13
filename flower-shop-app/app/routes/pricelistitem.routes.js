module.exports = app => {
  const ctrl = require('../controllers/pricelistitem.controller.js');
  const router = require('express').Router();

  // Create a new PriceListItem
  router.post('/', ctrl.create);

  // Retrieve all PriceListItem
  router.get('/', ctrl.findAll);

  // Retrieve a single PriceListItem
  router.get('/:priceListId/:goodsId', ctrl.findOne);

  // Update a PriceListItem
  router.put('/:priceListId/:goodsId', ctrl.update);

  // Delete a PriceListItem
  router.delete('/:priceListId/:goodsId', ctrl.delete);

  // Delete all PriceListItem
  router.delete('/', ctrl.deleteAll);

  app.use('/api/pricelistitems', router);
  console.log('router for /api/pricelistitems initialized');
};
