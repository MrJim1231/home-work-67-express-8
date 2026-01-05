// controllers/articleController.js
const Article = require("../models/Article");

// GET /articles
// Supports projection via query param 'fields' (e.g., ?fields=title,-_id)
exports.getAll = async (req, res, next) => {
  try {
    const projection = req.query.fields ? req.query.fields.split(',').join(' ') : null;
    const articles = await Article.model.find({}, projection);
    res.json({ code: 200, data: articles });
  } catch (error) {
    next(error);
  }
};

// GET /articles/cursor
// Demonstrates using a cursor to stream documents without loading them all into an array
exports.getAllCursor = async (req, res, next) => {
  try {
    const cursor = Article.model.find().cursor();
    
    res.setHeader('Content-Type', 'application/json');
    res.write('{"code": 200, "data": [');
    
    let isFirst = true;
    
    cursor.on('data', (doc) => {
      if (!isFirst) {
        res.write(',');
      }
      res.write(JSON.stringify(doc));
      isFirst = false;
    });
    
    cursor.on('end', () => {
      res.write(']}');
      res.end();
    });
    
    cursor.on('error', (err) => {
      next(err);
    });
  } catch (error) {
    next(error);
  }
};

// GET /articles/:articleId
exports.getById = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const article = await Article.getById(id);

    if (!article) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, data: article });
  } catch (error) {
    next(error);
  }
};

// POST /articles (insertOne equivalent)
exports.create = async (req, res, next) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json({ code: 201, message: "Article created", data: article });
  } catch (error) {
    next(error);
  }
};

// POST /articles/bulk (insertMany)
exports.createMany = async (req, res, next) => {
  try {
    const articles = req.body; // Expecting an array of articles
    if (!Array.isArray(articles)) {
      return res.status(400).json({ code: 400, message: "Expected an array of objects" });
    }
    const result = await Article.model.insertMany(articles);
    res.status(201).json({ code: 201, message: "Articles created", data: result });
  } catch (error) {
    next(error);
  }
};

// PATCH /articles/:articleId (updateOne)
exports.updateOne = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const result = await Article.model.updateOne({ _id: id }, req.body);

    if (result.matchedCount === 0) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, message: "Article updated", data: result });
  } catch (error) {
    next(error);
  }
};

// PATCH /articles (updateMany)
exports.updateMany = async (req, res, next) => {
  try {
    const { filter, update } = req.body;
    const result = await Article.model.updateMany(filter || {}, update || {});
    res.json({ code: 200, message: "Articles updated", data: result });
  } catch (error) {
    next(error);
  }
};

// PUT /articles/replace/:articleId (replaceOne)
exports.replaceOne = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const result = await Article.model.replaceOne({ _id: id }, req.body);

    if (result.matchedCount === 0) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, message: "Article replaced", data: result });
  } catch (error) {
    next(error);
  }
};

// DELETE /articles/:articleId (deleteOne equivalent)
exports.remove = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const result = await Article.model.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, message: "Article deleted" });
  } catch (error) {
    next(error);
  }
};

// DELETE /articles (deleteMany)
exports.removeMany = async (req, res, next) => {
  try {
    const filter = req.body.filter || {};
    const result = await Article.model.deleteMany(filter);
    res.json({ code: 200, message: "Articles deleted", data: result });
  } catch (error) {
    next(error);
  }
};

