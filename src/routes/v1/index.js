const exprees = require('express');


const { InfoController } = require('../../controllers');
const router = exprees.Router();

router.get('/info', InfoController.info);

module.exports = router;