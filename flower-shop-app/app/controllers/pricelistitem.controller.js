const db = require('../models');
const PriceListItem = db.priceListItem;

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

// Составной первичный ключ: priceListId + goodsId
const keyOf = req => ({
  priceListId: req.params.priceListId,
  goodsId: req.params.goodsId
});

// Create and Save a new PriceListItem
exports.create = (req, res) => {
  PriceListItem.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while creating the PriceListItem.'));
};

// Retrieve all PriceListItem from the database.
exports.findAll = (req, res) => {
  PriceListItem.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => fail(res, err, 'Some error occurred while retrieving PriceListItem.'));
};

// Find a single PriceListItem by priceListId and goodsId
exports.findOne = (req, res) => {
  PriceListItem.findOne({ where: keyOf(req) })
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: 'Cannot find PriceListItem with the given key.' });
      }
    })
    .catch(err => fail(res, err, 'Error retrieving PriceListItem.'));
};

// Update a PriceListItem by priceListId and goodsId
exports.update = (req, res) => {
  PriceListItem.update(req.body, { where: keyOf(req) })
    .then(([num]) => {
      if (num == 1) {
        res.send({ message: 'PriceListItem was updated successfully.' });
      } else {
        res.send({
          message: 'Cannot update PriceListItem. Maybe PriceListItem was not found or req.body is empty!'
        });
      }
    })
    .catch(err => fail(res, err, 'Error updating PriceListItem.'));
};

// Delete a PriceListItem by priceListId and goodsId
exports.delete = (req, res) => {
  PriceListItem.destroy({ where: keyOf(req) })
    .then(num => {
      if (num == 1) {
        res.send({ message: 'PriceListItem was deleted successfully!' });
      } else {
        res.send({ message: 'Cannot delete PriceListItem. Maybe PriceListItem was not found!' });
      }
    })
    .catch(err => fail(res, err, 'Could not delete PriceListItem.'));
};

// Delete all PriceListItem from the database.
exports.deleteAll = (req, res) => {
  PriceListItem.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} PriceListItem were deleted successfully!` });
    })
    .catch(err => fail(res, err, 'Some error occurred while removing all PriceListItem.'));
};
