module.exports = app => {
  const ctrl = require('../controllers/pricelistitem.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/pricelistitems:
   *   post:
   *     tags: [PriceListItems]
   *     summary: Добавить позицию в прайс-лист
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               priceListId: { type: integer, example: 1 }
   *               goodsId: { type: integer, example: 1 }
   *               price: { type: number, example: 150.00 }
   *     responses:
   *       200: { description: Позиция создана }
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/pricelistitems:
   *   get:
   *     tags: [PriceListItems]
   *     summary: Получить все позиции прайс-листов
   *     responses:
   *       200: { description: Список позиций }
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/pricelistitems/{id}:
   *   get:
   *     tags: [PriceListItems]
   *     summary: Получить позицию по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Позиция прайс-листа }
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/pricelistitems/{id}:
   *   put:
   *     tags: [PriceListItems]
   *     summary: Обновить позицию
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
   * /api/pricelistitems/{id}:
   *   delete:
   *     tags: [PriceListItems]
   *     summary: Удалить позицию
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
   * /api/pricelistitems:
   *   delete:
   *     tags: [PriceListItems]
   *     summary: Удалить все позиции
   *     responses:
   *       200: { description: Все позиции удалены }
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/pricelistitems', router);
  console.log('router for /api/pricelistitems initialized');
};