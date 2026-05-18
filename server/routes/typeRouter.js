const Router = require('express');
const router = new Router();
const typeController = require('../controllers/typeController');

router.post('/', typeController.create);
router.get('/', typeController.getAll);
router.delete('/:type_id', typeController.delete); // Новый маршрут для удаления

module.exports = router;
