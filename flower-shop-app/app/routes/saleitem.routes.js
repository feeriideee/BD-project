module.exports = app => {
  const ctrl = require('../controllers/saleitem.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/saleitems:
   *   post:
   *     tags: [SaleItems]
   *     summary: Добавить товар в продажу
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               saleId: { type: integer, example: 1 }
   *               goodsId: { type: integer, example: 1 }
   *               quantity: { type: integer, example: 2 }
   *     responses:
   *       200: { description: Позиция продажи создана }
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/saleitems:
   *   get:
   *     tags: [SaleItems]
   *     summary: Получить все позиции продаж
   *     responses:
   *       200: { description: Список позиций продаж }
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/saleitems/{id}:
   *   get:
   *     tags: [SaleItems]
   *     summary: Получить позицию по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Позиция продажи }
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/saleitems/{id}:
   *   put:
   *     tags: [SaleItems]
   *     summary: Обновить позицию продажи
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
   * /api/saleitems/{id}:
   *   delete:
   *     tags: [SaleItems]
   *     summary: Удалить позицию продажи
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
   * /api/saleitems:
   *   delete:
   *     tags: [SaleItems]
   *     summary: Удалить все позиции продаж
   *     responses:
   *       200: { description: Все позиции удалены }
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/saleitems', router);
  console.log('router for /api/saleitems initialized');
};