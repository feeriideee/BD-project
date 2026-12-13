const db = require('../models');
const SaleItem = db.saleItem;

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

// Составной первичный ключ: saleId + goodsId
const keyOf = req => ({
  saleId: req.params.saleId,
  goodsId: req.params.goodsId
});

// Create and Save a new SaleItem
exports.create = (req, res) => {
  SaleItem.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while creating the SaleItem.'));
};

// Retrieve all SaleItem from the database.
exports.findAll = (req, res) => {
  SaleItem.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while retrieving SaleItem.'));
};

// Find a single SaleItem by saleId and goodsId
exports.findOne = (req, res) => {
  SaleItem.findOne({ where: keyOf(req) })
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: 'Cannot find SaleItem with the given key.' });
      }
    })
    .catch(err => fail(res, err, 'Error retrieving SaleItem.'));
};

// Update a SaleItem by saleId and goodsId
exports.update = (req, res) => {
  SaleItem.update(req.body, { where: keyOf(req) })
    .then(([num]) => {
      if (num == 1) {
        res.send({ message: 'SaleItem was updated successfully.' });
      } else {
        res.send({
          message: 'Cannot update SaleItem. Maybe SaleItem was not found or req.body is empty!'
        });
      }
    })
    .catch(err => fail(res, err, 'Error updating SaleItem.'));
};

// Delete a SaleItem by saleId and goodsId
exports.delete = (req, res) => {
  SaleItem.destroy({ where: keyOf(req) })
    .then(num => {
      if (num == 1) {
        res.send({ message: 'SaleItem was deleted successfully!' });
      } else {
        res.send({ message: 'Cannot delete SaleItem. Maybe SaleItem was not found!' });
      }
    })
    .catch(err => fail(res, err, 'Could not delete SaleItem.'));
};

// Delete all SaleItem from the database.
exports.deleteAll = (req, res) => {
  SaleItem.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} SaleItem were deleted successfully!` });
    })
    .catch(err => fail(res, err, 'Some error occurred while removing all SaleItem.'));
};
