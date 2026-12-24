const db = require('../models');
const Sale = db.sale;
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

// Create and Save a new Sale
exports.create = (req, res) => {
  Sale.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while creating the Sale.'));
};

// Retrieve all Sale from the database.
exports.findAll = (req, res) => {
  Sale.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while retrieving Sale.'));
};

// Find a single Sale with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Sale.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Sale with id=${id}.` });
      }
    })
    .catch(err => fail(res, err, 'Error retrieving Sale with id=' + id));
};

// Update a Sale by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Sale.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num == 1) {
        res.send({ message: 'Sale was updated successfully.' });
      } else {
        res.send({
          message: `Cannot update Sale with id=${id}. Maybe Sale was not found or req.body is empty!`
        });
      }
    })
    .catch(err => fail(res, err, 'Error updating Sale with id=' + id));
};

// Delete a Sale with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Sale.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: 'Sale was deleted successfully!' });
      } else {
        res.send({ message: `Cannot delete Sale with id=${id}. Maybe Sale was not found!` });
      }
    })
    .catch(err => fail(res, err, 'Could not delete Sale with id=' + id));
};

// Delete all Sale from the database.
exports.deleteAll = (req, res) => {
  Sale.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Sale were deleted successfully!` });
    })
    .catch(err => fail(res, err, 'Some error occurred while removing all Sale.'));
};

// Получение продаж за период
exports.getSalesByPeriod = async (req, res) => {
  try {
    const startDate = req.params.startDate;
    const endDate = req.params.endDate;

    const result = await db.sequelize.query(
      `SELECT *
       FROM sales
       WHERE sale_date BETWEEN :startDate AND :endDate
       ORDER BY sale_date`,
      {
        model: Sale,
        mapToModel: true,
        replacements: {
          startDate: startDate,
          endDate: endDate
        },
        type: QueryTypes.SELECT
      }
    );

    res.send(result);

  } catch (err) {
    res.status(500).send({
      message: err.message || 'Error retrieving sales by period.'
    });
  }
};