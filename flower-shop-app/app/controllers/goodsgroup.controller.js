const db = require("../models");
// Обратите внимание: db.goodsGroup должно совпадать с тем, как вы назвали модель в models/index.js
const GoodsGroup = db.goodsGroup; 
const Op = db.Sequelize.Op;

// 1. Создать новую группу товаров
exports.create = (req, res) => {
    // ВАЖНО: используем req.body.name, а не req.body.title!
    if (!req.body.name) {
        res.status(400).send({
            message: "Content can not be empty! Name is required."
        });
        return;
    }

    // Создаем объект группы
    const goodsgroup = {
        name: req.body.name, // <--- Вот тут исправлена ошибка из методички
        description: req.body.description,
        baseGoodsGroup: req.body.baseGoodsGroup
    };

    // Сохраняем в базу
    GoodsGroup.create(goodsgroup)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the GoodsGroup."
            });
        });
};

// 2. Получить все группы (с возможностью поиска по имени)
exports.findAll = (req, res) => {
    const name = req.query.name;
    var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

    GoodsGroup.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving GoodsGroups."
            });
        });
};

// 3. Получить одну группу по ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    GoodsGroup.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find GoodsGroup with id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving GoodsGroup with id=" + id
            });
        });
};

// 4. Обновить группу по ID
exports.update = (req, res) => {
    const id = req.params.id;

    GoodsGroup.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "GoodsGroup was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update GoodsGroup with id=${id}. Maybe GoodsGroup was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating GoodsGroup with id=" + id
            });
        });
};

// 5. Удалить одну группу по ID
exports.delete = (req, res) => {
    const id = req.params.id;

    GoodsGroup.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "GoodsGroup was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete GoodsGroup with id=${id}. Maybe GoodsGroup was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete GoodsGroup with id=" + id
            });
        });
};

// 6. Удалить все группы
exports.deleteAll = (req, res) => {
    GoodsGroup.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} GoodsGroups were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while removing all GoodsGroups."
            });
        });
};