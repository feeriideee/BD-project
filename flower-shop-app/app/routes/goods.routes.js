module.exports = app => {
  const ctrl = require('../controllers/goods.controller.js');
  const router = require('express').Router();

  // Create a new Goods
  router.post('/', ctrl.create);

  // Retrieve all Goods
  router.get('/', ctrl.findAll);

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
