const express = require('express');
const {createArticle, recupArticle, modifyArticle, deleteArticle} = require("../controllers/post_controllers")
const router = express.Router();

router.post('/', createArticle);
router.get('/', recupArticle);
router.put('/:id', modifyArticle)
router.delete('/:id', deleteArticle)


module.exports = router;
