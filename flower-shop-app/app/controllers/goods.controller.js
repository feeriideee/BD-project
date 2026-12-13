const db = require('../models');
const Goods = db.goods;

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
