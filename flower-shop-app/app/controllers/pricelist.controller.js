const db = require('../models');
const PriceList = db.priceList;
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

// Create and Save a new PriceList
exports.create = (req, res) => {
  PriceList.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while creating the PriceList.'));
};

// Retrieve all PriceList from the database.
exports.findAll = (req, res) => {
  PriceList.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while retrieving PriceList.'));
};

// Find a single PriceList with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  PriceList.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find PriceList with id=${id}.` });
      }
    })
    .catch(err => fail(res, err, 'Error retrieving PriceList with id=' + id));
};

// Update a PriceList by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  PriceList.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num == 1) {
        res.send({ message: 'PriceList was updated successfully.' });
      } else {
        res.send({
          message: `Cannot update PriceList with id=${id}. Maybe PriceList was not found or req.body is empty!`
        });
      }
    })
    .catch(err => fail(res, err, 'Error updating PriceList with id=' + id));
};

// Delete a PriceList with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  PriceList.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: 'PriceList was deleted successfully!' });
      } else {
        res.send({ message: `Cannot delete PriceList with id=${id}. Maybe PriceList was not found!` });
      }
    })
    .catch(err => fail(res, err, 'Could not delete PriceList with id=' + id));
};

// Delete all PriceList from the database.
exports.deleteAll = (req, res) => {
  PriceList.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} PriceList were deleted successfully!` });
    })
    .catch(err => fail(res, err, 'Some error occurred while removing all PriceList.'));
};

// Получение прайс-листа по категории
exports.getPriceListByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const result = await db.sequelize.query(
      'SELECT * FROM pricelists WHERE category = :category',
      {
        model: PriceList,
        mapToModel: true,
        replacements: { category: category },
        type: QueryTypes.SELECT
      }
    );

    res.send(result);

  } catch (err) {
    res.status(500).send({
      message: err.message || 'Error retrieving price list.'
    });
  }
};
