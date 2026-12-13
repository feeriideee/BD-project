module.exports = app => {
  const ctrl = require('../controllers/saleitem.controller.js');
  const router = require('express').Router();

  // Create a new SaleItem
  router.post('/', ctrl.create);

  // Retrieve all SaleItem
  router.get('/', ctrl.findAll);

  // Retrieve a single SaleItem
  router.get('/:saleId/:goodsId', ctrl.findOne);

  // Update a SaleItem
  router.put('/:saleId/:goodsId', ctrl.update);

  // Delete a SaleItem
  router.delete('/:saleId/:goodsId', ctrl.delete);

  // Delete all SaleItem
  router.delete('/', ctrl.deleteAll);

  app.use('/api/saleitems', router);
  console.log('router for /api/saleitems initialized');
};
