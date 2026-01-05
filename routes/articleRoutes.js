const express = require("express");
const router = express.Router();

const controller = require("../controllers/articleController");
const jwtAuth = require("../middlewares/jwtAuth");
const articleAccess = require("../middlewares/articleAccess");

// 🔐 Все routes защищены JWT
// 🛡️ articleAccess — проверка прав (admin)

// Read
router.get("/", jwtAuth, controller.getAll);
router.get("/cursor", jwtAuth, controller.getAllCursor);
router.get("/:articleId", jwtAuth, articleAccess, controller.getById);

// Create
router.post("/", jwtAuth, articleAccess, controller.create); // insertOne equivalent
router.post("/bulk", jwtAuth, articleAccess, controller.createMany); // insertMany

// Update
router.patch("/:articleId", jwtAuth, articleAccess, controller.updateOne); // updateOne
router.patch("/", jwtAuth, articleAccess, controller.updateMany); // updateMany
router.put("/replace/:articleId", jwtAuth, articleAccess, controller.replaceOne); // replaceOne

// Delete
router.delete("/:articleId", jwtAuth, articleAccess, controller.remove); // deleteOne equivalent
router.delete("/", jwtAuth, articleAccess, controller.removeMany); // deleteMany

module.exports = router;

