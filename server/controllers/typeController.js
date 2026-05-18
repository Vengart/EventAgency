const {Type} = require('../models/models')
const ApiError = require('../error/ApiError');

class TypeController {
    async create(req, res) {
        const {naming} = req.body
        const type = await Type.create({naming})
        return res.json(type)
    }

    async getAll(req, res) {
        const types = await Type.findAll()
        return res.json(types)
    }
    async delete(req, res) {
        const { type_id } = req.params;
        try {
            const type = await Type.destroy({ where: { type_id } });
            if (type) {
                return res.json({ message: 'Type deleted successfully' });
            } else {
                await type.destroy();
                return res.json({ message: `Type deleted succcessfully` });
            }
        } catch (error) {
            return next(ApiError.internal('Failed to delete type'));
        }
    }
    // async delete(req, res, next) {
    //     const { naming } = req.params;
    //     try {
    //         const type = await Type.findOne({ where: { naming } });
    //         if (!type) {
    //             return next(ApiError.notFound(`Type with naming '${naming}' not found`));
    //         }
    //         await type.destroy();
    //         return res.json({ message: `Type '${naming}' deleted successfully` });
    //     } catch (error) {
    //         return next(ApiError.internal('Failed to delete type'));
    //     }
    // }
}

module.exports = new TypeController()