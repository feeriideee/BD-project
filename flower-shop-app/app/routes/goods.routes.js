module.exports = app => {
  const ctrl = require('../controllers/goods.controller.js');
  const router = require('express').Router();

  /**
   * @swagger
   * /api/goods:
   *   post:
   *     summary: Создать новый товар
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       201:
   *         description: Товар создан
   */
  router.post('/', ctrl.create);

  /**
   * @swagger
   * /api/goods:
   *   get:
   *     summary: Получить список всех товаров
   *     responses:
   *       200:
   *         description: Список товаров
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get('/', ctrl.findAll);

  /**
   * @swagger
   * /api/goods/paged:
   *   get:
   *     summary: Получить список товаров постранично
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *         description: Номер страницы
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *         description: Размер страницы
   *     responses:
   *       200:
   *         description: Постраничный список товаров
   */
  router.get('/paged', ctrl.findAllPaged);

  /**
   * @swagger
   * /api/goods/country/{country}:
   *   get:
   *     summary: Получить товары по стране
   *     parameters:
   *       - in: path
   *         name: country
   *         required: true
   *         schema:
   *           type: string
   *         description: Страна происхождения
   *     responses:
   *       200:
   *         description: Список товаров
   */
  router.get('/country/:country', ctrl.getGoodsByCountry);

  /**
   * @swagger
   * /api/goods/group/{groupId}:
   *   get:
   *     summary: Получить товары по группе
   *     parameters:
   *       - in: path
   *         name: groupId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Список товаров
   */
  router.get('/group/:groupId', ctrl.getGoodsByGroup);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     summary: Получить только название группы товара
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Название группы
   */
  router.get('/:id/goodsgroupname', ctrl.getGoodsGroupName);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     summary: Получить всю запись группы товара
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект группы
   */
  router.get('/:id/goodsgroup', ctrl.getGoodsGroup);

  /**
   * @swagger
   * /api/goods/{id}/withgroup:
   *   get:
   *     summary: Получить товар вместе с названием категории
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Товар с полем groupName
   */
  router.get('/:id/withgroup', ctrl.getGoodsWithGroup);

  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     summary: Получить товар по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Товар
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   */
  router.get('/:id', ctrl.findOne);

  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     summary: Обновить товар
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Обновлено
   */
  router.put('/:id', ctrl.update);

  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     summary: Удалить товар по ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Удалено
   */
  router.delete('/:id', ctrl.delete);

  /**
   * @swagger
   * /api/goods:
   *   delete:
   *     summary: Удалить все товары
   *     responses:
   *       200:
   *         description: Все товары удалены
   */
  router.delete('/', ctrl.deleteAll);

  app.use('/api/goods', router);
  console.log('router for /api/goods initialized');
};