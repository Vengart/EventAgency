const sequelize = require('../db')
const {DataTypes} = require('sequelize')

const User = sequelize.define('user', {
    user_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, defaultValue: "user111"},
    surname: {type: DataTypes.STRING, defaultValue: "__"},
    age: {type: DataTypes.DATEONLY, defaultValue: "2000-01-01"},
    email: {type: DataTypes.STRING, unique: true,},
    password: {type: DataTypes.STRING, defaultValue: "123"},
    role: {type: DataTypes.STRING, defaultValue: "Client"},
})

const Client = sequelize.define('client', {
    client_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    user_id : {type: DataTypes.INTEGER},
    payment_info: {type: DataTypes.STRING},
})

const Manager = sequelize.define('manager', {
    manager_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    user_id : {type: DataTypes.INTEGER},
    // chat_id: {type: DataTypes.STRING},
})

const EventParticipants = sequelize.define('eventParticipants', {
    participant_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    client_id : {type: DataTypes.INTEGER},
    manager_id : {type: DataTypes.INTEGER},
})

const Event = sequelize.define('event', {
    event_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    title : {type: DataTypes.STRING, allowNull: false},
    description : {type: DataTypes.TEXT },
    date: {type: DataTypes.DATEONLY},
    location : {type: DataTypes.STRING},
    img: {type: DataTypes.STRING},
    video: {type: DataTypes.STRING},
    type_id: {type: DataTypes.INTEGER, allowNull: false},
})

// const LocalChats = sequelize.define('localChats', {
//     chat_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     manager_id : {type: DataTypes.INTEGER,},
//     messages_id : {type: DataTypes.INTEGER,},
//     timestamp : {type: DataTypes.DATE},
//     list_id : {type: DataTypes.INTEGER, allowNull: false},
// })

// const List = sequelize.define('list', {
//     list_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     description : {type: DataTypes.STRING,},
//     is_manager_approved : {type: DataTypes.BOOLEAN,},
// })

// const Messages = sequelize.define('messages', {
//     messages_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     // type : {type: DataTypes.INTEGER,},
//     messages : {type: DataTypes.STRING,},
//     timestamp : {type: DataTypes.DATE},
// })

const Type = sequelize.define('type', {
    type_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    naming : {type: DataTypes.STRING,},
})


User.hasOne(Client)
Client.belongsTo(User)

User.hasOne(Manager)
Manager.belongsTo(User)

// Event.hasOne(LocalChats)
// LocalChats.belongsTo(Event)

// LocalChats.hasOne(List)
// List.belongsTo(LocalChats)

// LocalChats.hasOne(Messages)
// Messages.belongsTo(LocalChats)

// Type.hasMany(Event)
// Event.belongsTo(Type, { foreignKey: 'type_id'});

// Event.hasMany(Type)
// Type.belongsTo(Event, { foreignKey: 'type_id'});

Manager.hasMany(Event, {as: 'listOfAtciveEvents'});
Event.belongsTo(Manager)

Event.belongsToMany(Client, {through: EventParticipants })
Client.belongsToMany(Event, {through: EventParticipants })

module.exports = {
    User,
    Manager,
    Client,
    Event,
    Type,
    EventParticipants,
}










// const sequelize = require('../db')
// const {DataTypes} = require('sequelize')

// const User = sequelize.define('user', {
//     user_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     name: {type: DataTypes.STRING, defaultValue: "user111"},
//     surname: {type: DataTypes.STRING, defaultValue: "__"},
//     age: {type: DataTypes.DATEONLY, defaultValue: "2000-01-01"},
//     email: {type: DataTypes.STRING, unique: true,},
//     password: {type: DataTypes.STRING, defaultValue: "123"},
//     role: {type: DataTypes.STRING, defaultValue: "Client"},
// })

// const Client = sequelize.define('client', {
//     client_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     user_id : {type: DataTypes.INTEGER},
//     payment_info: {type: DataTypes.STRING},
// })

// const Manager = sequelize.define('manager', {
//     manager_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     user_id : {type: DataTypes.INTEGER},
//     // chat_id: {type: DataTypes.STRING},
// })

// const EventParticipants = sequelize.define('eventParticipants', {
//     participant_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     client_id : {type: DataTypes.INTEGER},
//     manager_id : {type: DataTypes.INTEGER},
// })

// const Event = sequelize.define('event', {
//     event_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     title : {type: DataTypes.STRING, allowNull: false},
//     description : {type: DataTypes.STRING, allowNull: false},
//     date: {type: DataTypes.DATEONLY},
//     location : {type: DataTypes.STRING, allowNull: false},
//     img: {type: DataTypes.STRING, allowNull: false},
//     scope: {type: DataTypes.STRING, defaultValue: "GlobalEvent"},
// })

// const LocalEvent = sequelize.define('localEvent', {
//     global_event_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     event_id : {type: DataTypes.INTEGER},
//     type_id: {type: DataTypes.STRING},
// })

// const GlobalEvent = sequelize.define('globalEvent', {
//     global_event_id : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     event_id : {type: DataTypes.INTEGER},
//     type_id: {type: DataTypes.INTEGER}, 
// })

// const LocalChats = sequelize.define('localChats', {
//     chat_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     manager_id : {type: DataTypes.INTEGER,},
//     messages_id : {type: DataTypes.INTEGER,},
//     timestamp : {type: DataTypes.DATE},
//     list_id : {type: DataTypes.INTEGER, allowNull: false},
// })

// const List = sequelize.define('list', {
//     list_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     description : {type: DataTypes.STRING,},
//     is_manager_approved : {type: DataTypes.BOOLEAN,},
// })

// const GlobalChats = sequelize.define('globalChats', {
//     globalchat_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     global_event_id : {type: DataTypes.INTEGER,},
//     views : {type: DataTypes.ARRAY(DataTypes.INTEGER), allowNull: false},
//     timestamp : {type: DataTypes.DATE},
//     messages_id : {type: DataTypes.INTEGER,},
// })

// const Messages = sequelize.define('messages', {
//     messages_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     // type : {type: DataTypes.INTEGER,},
//     messages : {type: DataTypes.STRING,},
//     timestamp : {type: DataTypes.DATE},
// })

// const Type = sequelize.define('type', {
//     type_id  : {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
//     naming : {type: DataTypes.STRING,},
// })


// User.hasOne(Client)
// Client.belongsTo(User)

// Manager.hasOne(Client)
// Client.belongsTo(Manager)

// Event.hasOne(LocalEvent)
// LocalEvent.belongsTo(Event)

// Event.hasOne(GlobalEvent, {
//     foreignKey: 'event_id', // Внешний ключ в таблице GlobalEvent
//     sourceKey: 'event_id',
//     onDelete: 'CASCADE' // При удалении события из таблицы Event, соответствующая запись будет удалена из таблицы GlobalEvent
// });
// GlobalEvent.belongsTo(Event)

// LocalEvent.hasOne(LocalChats)
// LocalChats.belongsTo(LocalEvent)

// LocalChats.hasOne(List)
// List.belongsTo(LocalChats)

// LocalChats.hasOne(Messages)
// Messages.belongsTo(LocalChats)

// GlobalEvent.hasOne(GlobalChats)
// GlobalChats.belongsTo(GlobalEvent)

// GlobalChats.hasOne(Messages)
// Messages.belongsTo(GlobalChats)

// Type.hasMany(GlobalEvent)
// GlobalEvent.belongsTo(Type, { foreignKey: 'type_id'});


// // LocalEvent.hasOne(Type)
// // Type.belongsTo(LocalEvent)

// Manager.hasMany(LocalEvent, {as: 'listOfAtciveEvents'});
// LocalEvent.belongsTo(Manager)

// Event.belongsToMany(Client, {through: EventParticipants })
// Client.belongsToMany(Event, {through: EventParticipants })

// module.exports = {
//     User,
//     Manager,
//     Client,
//     Event,
//     Type,
//     EventParticipants,
//     LocalEvent,
//     GlobalEvent,
//     GlobalChats,
//     LocalChats,
//     List,
//     Messages,
// }