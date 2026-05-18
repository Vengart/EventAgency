const ApiError = require('../error/ApiError');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {User} = require('../models/models')
// const {User, Basket} = require('../models/models')

jwtkey = process.env.SECRET_KEY

const generateJwt = (user_id, email, role) => {
    return jwt.sign(
        {user_id, email, role},
        jwtkey,
        {expiresIn: '24h'}
    )
}


class UserController {
    async registration(req, res, next) {
        const {email, password, role} = req.body;
        if (!email || !password) {
            return next(ApiError.badRequest('Некоректний пароль або email'));
        }
        const candidate = await User.findOne({where: {email}});
        if (candidate) {
            return next(ApiError.badRequest('Nemaye'));
        }
        const hashPassword = await bcrypt.hash(password, 5);
        const user = await User.create({email, role, password: hashPassword});
        const token = generateJwt(user.user_id, user.email, user.role);
        return res.json({token});
    }

    async login(req, res, next) {
        const {email, password} = req.body;
            const user = await User.findOne({where: {email}});
            if (!user) {
                return next(ApiError.internal('Користувача не знайдено'));
            }
            let comparePassword = bcrypt.compareSync(password, user.password);
            if (!comparePassword) {
                return next(ApiError.internal('Пароль неправильний'));
            }
            const token = generateJwt(user.user_id, user.email, user.role);
            return res.json({token});
        // try{
        //     const {email, password} = req.body;
        //     const user = await User.findOne({where: {email}});
        //     if (!user) {
        //         return next(ApiError.internal('Користувача не знайдено'));
        //     }
        //     let comparePassword = bcrypt.compareSync(password, user.password);
        //     if (!comparePassword) {
        //         return next(ApiError.internal('Пароль неправильний'));
        //     }
        //     const token = generateJwt(user.id, user.email, user.role);
        //     return res.json({token});
        // }catch(e){
        //     return next(e);
        // }
    }

    async check(req, res, next) {
        const token = generateJwt(req.user.user_id, req.user.email, req.user.role);
        return res.json({token});
        // const query = req.query;
        // res.json(query);
        // const {id} = req.query;
        // if(!id){
        //     return next(ApiError.badRequest("netu"))
        // }
        // res.json(id);
        // res.json("aboba");
    }
}

module.exports = new UserController()
