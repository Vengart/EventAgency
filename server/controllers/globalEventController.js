const ApiError = require('../error/ApiError');
const { Event, EventInfo } = require('../models/models'); // Убедитесь, что импортируются правильные модели
const uuid = require('uuid');
const path = require('path');

class GlobalEventController {
    async create(req, res, next) {
        try {
            const { title, description, date, location, type_id } = req.body;
            const img = req.files ? req.files.img : null;
            const video = req.files ? req.files.video : null;

            if (!title || !description) {
                return next(ApiError.badRequest('Поля "title" та "description" є обов\'язковими.'));
            }

            let filename1 = img ? uuid.v4() + ".jpg" : null;
            let filename2 = video ? uuid.v4() + ".mp4" : null;

            if (img) img.mv(path.resolve(__dirname, '..', 'static', filename1));
            if (video) video.mv(path.resolve(__dirname, '..', 'static', filename2));

            const event = await Event.create({
                title,
                description,
                date,
                location,
                img: filename1,
                video: filename2,
                type_id: type_id || null,
            });

            return res.status(200).json({ event });
        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }


    async getAll(req, res) {
        try {
            let { type_id, limit, page } = req.query;
            page = page || 1;
            limit = limit || 9;
            let offset = page * limit - limit;

            let events;
            if (!type_id) {
                events = await Event.findAndCountAll({
                    limit, offset,
                });
            } else {
                events = await Event.findAndCountAll({
                    where: { type_id }, limit, offset,
                });
            }

            return res.json(events);
        } catch (e) {
            return res.status(500).json({ message: e.message });
        }
    }

    async getOne(req, res) {
        try {
            const { event_id } = req.params;
            const event = await Event.findOne({
                where: { event_id }, // where: { id: event_id }, было так.
                // include: [{ model: EventInfo, as: 'info' }],
            });

            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }

            return res.json(event);
        } catch (e) {
            return res.status(500).json({ message: e.message });
        }
    }

    async delete(req, res, next) {
        try {
            const { event_id } = req.params;
            const event = await Event.findOne({ where: { event_id } });

            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }

            await Event.destroy({ where: { event_id } });
            return res.status(200).json({ message: 'Event deleted' });
        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }
}

module.exports = new GlobalEventController();














// const ApiError = require('../error/ApiError');
// const bcrypt = require('bcrypt')
// const jwt = require('jsonwebtoken')
// const {Event} = require('../models/models')
// const uuid = require('uuid')
// // const {User, Basket} = require('../models/models')
// const path = require('path');
// const { where } = require('sequelize');


// class GlobalEventController {
//     async create(req, res, next) {
//         try{
//             const {title, description, date, location, scope, type_id} = req.body
//             const {img} = req.files
//             let filename = uuid.v4() + ".jpg"
//             img.mv(path.resolve(__dirname, '..', 'static', filename))

//             const event = await Event.create({
//                 title,
//                 description,
//                 date,
//                 location,
//                 img: filename,
//                 type_id,
//                 // scope: "GlobalEvent" // Не уверен, нужно ли вам это поле
//             });
//             if (scope) {
//                 scope = JSON.parse(info)
//                 info.forEach(i =>
//                     EventInfo.create({
//                         title: i.title,
//                         description: i.description,
//                         deviceId: device.id
//                     })
//                 )
//             }

//             const globalEvent = await Event.create({
//                 event_id: event.event_id, // Присваиваем идентификатор события из таблицы Event
//                 type_id
//             });
//             globalEvent.setEvent([...globalEvent.events, event]); // Добавляем созданное событие в массив событий

//             return res.status(200).json({ event});
//         }catch(e){
//             next(ApiError.badRequest(e.message));
//         }
//     }

//     async getAll(req, res) {
//         let {type_id, limit, page} = req.query
//         page = page || 1
//         limit = limit || 9
//         let offset = page * limit -limit 
//         let events;
//         if (!type_id) {
//             events = await Event.findAndCountAll({
//                 limit, offset,
//                 // include: Event, // Включаем связанную модель Event
//                 raw: true // Включаем опцию raw: true
//             });
//         } else {
//             events = await Event.findAndCountAll({
//                 where: { type_id }, limit, offset,
//                 // include: Event, // Включаем связанную модель Event
//                 raw: true // Включаем опцию raw: true
//             });
//         }

//         return res.json(events)
//         //раньше ивентс были глобалИвентс
//     }

//     async getOne(req, res) {
//         const {event_id} = req.params
//         const event = await Event.findOne(
//             {
//                 where: {event_id},
//                 // include: [{model: description, as: 'info'}]
//             },
//         )
//         return res.json(event)
//     }
// }

// module.exports = new GlobalEventController()
