module.exports = app => {
  const ctrl = require('../controllers/pricelist.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     tags: [PriceLists]
   *     summary: Создать прайс-лист
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               category: { type: string, example: retail }
   *               date: { type: string, format: date, example: "2026-12-24" }
   *     responses:
   *       200: { description: Прайс-лист создан }
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/pricelists:
   *   get:
   *     tags: [PriceLists]
   *     summary: Получить все прайс-листы
   *     responses:
   *       200: { description: Список прайс-листов }
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/pricelists/category/{category}:
   *   get:
   *     tags: [PriceLists]
   *     summary: Получить прайс-листы по категории
   *     parameters:
   *       - in: path
   *         name: category
   *         required: true
   *         schema: { type: string }
   *     responses:
   *       200: { description: Список прайс-листов категории }
   */
  router.get('/category/:category', ctrl.getPriceListByCategory);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     tags: [PriceLists]
   *     summary: Получить прайс-лист по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Прайс-лист }
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   put:
   *     tags: [PriceLists]
   *     summary: Обновить прайс-лист
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put('/:id', ctrl.update);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   delete:
   *     tags: [PriceLists]
   *     summary: Удалить прайс-лист
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete('/:id', ctrl.delete);

  /**
   * @swagger
   * /api/pricelists:
   *   delete:
   *     tags: [PriceLists]
   *     summary: Удалить все прайс-листы
   *     responses:
   *       200: { description: Все прайс-листы удалены }
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/pricelists', router);
  console.log('router for /api/pricelists initialized');
};