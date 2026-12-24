module.exports = app => {
  const ctrl = require('../controllers/sale.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/sales:
   *   post:
   *     tags: [Sales]
   *     summary: Создать продажу (чек)
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               saleDate: { type: string, format: date, example: "2026-12-24" }
   *               issueTime: { type: string, example: "10:30:00" }
   *               status: { type: string, example: оформлена }
   *               discountPercent: { type: number, example: 5 }
   *     responses:
   *       200: { description: Продажа создана }
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/sales:
   *   get:
   *     tags: [Sales]
   *     summary: Получить все продажи
   *     responses:
   *       200: { description: Список продаж }
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/sales/period/{startDate}/{endDate}:
   *   get:
   *     tags: [Sales]
   *     summary: Получить продажи за период
   *     parameters:
   *       - in: path
   *         name: startDate
   *         required: true
   *         schema: { type: string, format: date }
   *       - in: path
   *         name: endDate
   *         required: true
   *         schema: { type: string, format: date }
   *     responses:
   *       200: { description: Список продаж за период }
   */
  router.get('/period/:startDate/:endDate', ctrl.getSalesByPeriod);

  /**
   * @swagger
   * /api/sales/{id}:
   *   get:
   *     tags: [Sales]
   *     summary: Получить продажу по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Продажа }
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/sales/{id}:
   *   put:
   *     tags: [Sales]
   *     summary: Обновить продажу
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
   * /api/sales/{id}:
   *   delete:
   *     tags: [Sales]
   *     summary: Удалить продажу по ID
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
   * /api/sales:
   *   delete:
   *     tags: [Sales]
   *     summary: Удалить все продажи
   *     responses:
   *       200: { description: Все продажи удалены }
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/sales', router);
  console.log('router for /api/sales initialized');
};