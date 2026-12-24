const db = require('../models');
const Goods = db.goods;
const { QueryTypes } = require('sequelize');

// Единая обработка ошибок: 400 для ошибок данных, 500 для остальных
const fail = (res, err, fallback) => {
  const clientErrors = [
    'SequelizeValidationError',
    'SequelizeUniqueConstraintError',
    'SequelizeForeignKeyConstraintError'
  ];
  const status = clientErrors.includes(err.name) ? 400 : 500;
  const message = err.errors && err.errors.length
    ? err.errors.map(e => e.message).join('; ')
    : err.message || fallback;
  res.status(status).send({ message });
};

// Create and Save a new Goods
exports.create = (req, res) => {
  Goods.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while creating the Goods.'));
};

// Retrieve all Goods from the database.
exports.findAll = (req, res) => {
  Goods.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while retrieving Goods.'));
};

// Find a single Goods with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Goods.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Goods with id=${id}.` });
      }
    })
    .catch(err => fail(res, err, 'Error retrieving Goods with id=' + id));
};

// Update a Goods by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Goods.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num == 1) {
        res.send({ message: 'Goods was updated successfully.' });
      } else {
        res.send({
          message: `Cannot update Goods with id=${id}. Maybe Goods was not found or req.body is empty!`
        });
      }
    })
    .catch(err => fail(res, err, 'Error updating Goods with id=' + id));
};

// Delete a Goods with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Goods.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: 'Goods was deleted successfully!' });
      } else {
        res.send({ message: `Cannot delete Goods with id=${id}. Maybe Goods was not found!` });
      }
    })
    .catch(err => fail(res, err, 'Could not delete Goods with id=' + id));
};

// Delete all Goods from the database.
exports.deleteAll = (req, res) => {
  Goods.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Goods were deleted successfully!` });
    })
    .catch(err => fail(res, err, 'Some error occurred while removing all Goods.'));
};

// Получение товаров по стране происхождения
exports.getGoodsByCountry = async (req, res) => {
  try {
    const country = req.params.country;

    const result = await db.sequelize.query(
      'SELECT * FROM goods WHERE country = :country',
      {
        model: Goods,
        mapToModel: true,
        replacements: { country: country },
        type: QueryTypes.SELECT
      }
    );

    res.send(result);

  } catch (err) {
    res.status(500).send({
      message: err.message || 'Error retrieving goods by country.'
    });
  }
};

// Получение товаров по категории
exports.getGoodsByGroup = async (req, res) => {
  try {
    const groupId = req.params.groupId;

    const result = await db.sequelize.query(
      'SELECT * FROM goods WHERE goods_group_id = :groupId',
      {
        model: Goods,
        mapToModel: true,
        replacements: { groupId: groupId },
        type: QueryTypes.SELECT
      }
    );

    res.send(result);

  } catch (err) {
    res.status(500).send({
      message: err.message || 'Error retrieving goods by group.'
    });
  }
};

// Получить только название группы товаров по ID товара (п. 2 методички)
exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT gg.name FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group_id WHERE g.id = ${id}`,
    { type: QueryTypes.SELECT }
  )
    .then(result => {
      res.send({
        name: `${result[0] && result[0].name ? result[0].name : 'NO_NAME_ERROR'}`
      });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup name."
      });
    });
};

// Получить всю запись группы товаров по ID товара (п. 5 и 6.2 методички)
exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT gg.* FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group_id WHERE g.id = :id',
    {
      model: db.goodsGroup,
      mapToModel: true,
      replacements: { id },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup."
      });
    });
};

// Получение товара с названием его категории
exports.getGoodsWithGroup = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db.sequelize.query(
      `SELECT
          g.*,
          gg.name AS "groupName"
       FROM goods g
       LEFT JOIN goodsgroups gg
          ON gg.id = g.goods_group_id
       WHERE g.id = :id`,
      {
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    );

    res.send(result[0] || { message: 'Goods not found.' });

  } catch (err) {
    res.status(500).send({
      message: err.message || 'Error retrieving goods with group.'
    });
  }
};

// Получение списка товаров с постраничной выгрузкой
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 10;
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Goods.findAndCountAll({
      limit: size,
      offset: offset,
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows,
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};