module.exports = app => {
  const ctrl = require('../controllers/pricelist.controller.js');
  const router = require('express').Router();

  // Create a new PriceList
  router.post('/', ctrl.create);

  // Retrieve all PriceList
  router.get('/', ctrl.findAll);

  // Retrieve a single PriceList
  router.get('/:id', ctrl.findOne);

  // Update a PriceList
  router.put('/:id', ctrl.update);

  // Delete a PriceList
  router.delete('/:id', ctrl.delete);

  // Delete all PriceList
  router.delete('/', ctrl.deleteAll);
  router.get('/category/:category', ctrl.getPriceListByCategory);
  
  app.use('/api/pricelists', router);
  console.log('router for /api/pricelists initialized');
};
