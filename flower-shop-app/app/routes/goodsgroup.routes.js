module.exports = app => {
  const ctrl = require('../controllers/goodsgroup.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/goodsgroups:
   *   post:
   *     tags: [GoodsGroups]
   *     summary: Создать группу товаров
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name: { type: string, example: Розы }
   *               description: { type: string, example: Срезанные цветы }
   *               baseGoodsGroup: { type: integer, example: null }
   *     responses:
   *       200: { description: Группа создана }
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/goodsgroups:
   *   get:
   *     tags: [GoodsGroups]
   *     summary: Получить все группы товаров
   *     responses:
   *       200: { description: Список групп }
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/goodsgroups/{id}/children:
   *   get:
   *     tags: [GoodsGroups]
   *     summary: Получить дочерние группы по ID родительской
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Список дочерних групп }
   */

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   get:
   *     tags: [GoodsGroups]
   *     summary: Получить группу по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Группа товаров }
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   put:
   *     tags: [GoodsGroups]
   *     summary: Обновить группу товаров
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
   * /api/goodsgroups/{id}:
   *   delete:
   *     tags: [GoodsGroups]
   *     summary: Удалить группу по ID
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
   * /api/goodsgroups:
   *   delete:
   *     tags: [GoodsGroups]
   *     summary: Удалить все группы
   *     responses:
   *       200: { description: Все группы удалены }
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/goodsgroups', router);
  console.log('router for /api/goodsgroups initialized');
};