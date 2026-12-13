module.exports = app => {
    const goodsgroup = require("../controllers/goodsgroup.controller.js");
    var router = require("express").Router();

    // Create a new GoodsGroup
    router.post("/", goodsgroup.create);

    // Retrieve all GoodsGroups
    router.get("/", goodsgroup.findAll);

    // Retrieve a single GoodsGroup with id
    router.get("/:id", goodsgroup.findOne);

    // Update a GoodsGroup with id
    router.put("/:id", goodsgroup.update);

    // Delete a GoodsGroup with id
    router.delete("/:id", goodsgroup.delete);

    // Delete all GoodsGroups
    router.delete("/", goodsgroup.deleteAll);

    // Применяем маршруты к базовому пути
    app.use('/api/goodsgroups', router);
};