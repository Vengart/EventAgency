import {makeAutoObservable} from "mobx";

export default class GlobalEventStore {
    

    constructor() {
        
        this._events = []
        this._types = []
        this._page = 1
        this._totalCount = 0
        this._limit = 8
        this._selectedType = {} 
        this._selectedEvent = {};
        makeAutoObservable(this)
        console.log('1, ' + this._events[1])
    }


    setTypes(types) {
        this._types = types
    }
    setEvents(events) {
        this._events = events
    }

    deleteType(type_id) {
        // Удаляем тип по его ID
        this._types = this._types.filter(type => type.type_id !== type_id);
        // Если удаленный тип был выбран, сбрасываем выбор
        if (this._selectedType.type_id === type_id) {
            this._selectedType = {};
        }
    }

    deleteEvent(event_id) {
        this._events = this._events.filter(event => event.event_id !== event_id);
        if (this._selectedEvent.event_id === event_id) {
            this._selectedEvent = {};
        }
    }

    setSelectedType(type) {
        this.setPage(1)
        this._selectedType = type
    }

    setPage(page) {
        this._page = page
    }
    setTotalCount(count) {
        this._totalCount = count
    }

    get types() {
        return this._types
    }

    get events() {
        return this._events
    }
    
    get selectedType() {
        return this._selectedType
    }

    
    get totalCount() {
        return this._totalCount
    }
    get page() {
        return this._page
    }
    get limit() {
        return this._limit
    }


    // constructor() {
    //     this._types = []
    //     this._brands = []
    //     this._devices = []
    //     this._selectedType = {}
    //     this._selectedBrand = {}
    //     this._page = 1
    //     this._totalCount = 0
    //     this._limit = 3
    //     makeAutoObservable(this)
    // }
    // this._events = [
        //     {event_id: 1, title: "Група Rammstein виступає в Одесі", description: "Німецький індастріал-метал гурт виступить із разовим концертом на стадіоні", date: "2020-01-01", location: "Вул. Київська", img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rammstein_Live_at_Madison_Square_Garden.jpg", scope: "GlobalEvent", },
        //     {event_id: 2, title: `П'єса: "Пастка долі"`, description: `Запрошуємо вас на захоплюючу драму "Пастка долі". Ця емоційна історія про кохання, зраду та спокуту захопить вас з перших хвилин. У центрі сюжету - загадкова та красива жінка, чия минула таємниця веде до непередбачуваних наслідків для всіх навколо...`, date: "2020-03-04", location: "Вул. Михайловська", img: "https://im.kommersant.ru/Issues.photo/RADIO/2022/10/12/KMO_111307_45777_1_t222_160021.jpg", scope: "GlobalEvent", },
        // ]
    // setGlobalEvents(globalEvents) {
    //     this._globalEvents = globalEvents
    // }

    // setSelectedEvent(event) {
    //     this.setPage(1)
    //     this._selectedEvent = event
    // }
    // get selectedEvent() {
    //     return this._selectedEvent
    // }

    // get globalEvents() {
    //     return this._globalEvents
    // }
}