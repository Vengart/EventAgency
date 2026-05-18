const Router = require('express');
const router = new Router();
const globalEventController = require('../controllers/globalEventController');

router.post('/', globalEventController.create);
router.get('/', globalEventController.getAll);
router.get('/:event_id', globalEventController.getOne);
router.delete('/:event_id', globalEventController.delete); 

module.exports = router