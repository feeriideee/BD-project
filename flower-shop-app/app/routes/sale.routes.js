module.exports = app => {
  const ctrl = require('../controllers/sale.controller.js');
  const router = require('express').Router();

  // Create a new Sale
  router.post('/', ctrl.create);

  // Retrieve all Sale
  router.get('/', ctrl.findAll);

  // Retrieve a single Sale
  router.get('/:id', ctrl.findOne);

  // Update a Sale
  router.put('/:id', ctrl.update);

  // Delete a Sale
  router.delete('/:id', ctrl.delete);

  // Delete all Sale
  router.delete('/', ctrl.deleteAll);

  router.get('/period/:startDate/:endDate', ctrl.getSalesByPeriod);
  
  app.use('/api/sales', router);
  console.log('router for /api/sales initialized');
};
