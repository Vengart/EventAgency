import {$authHost, $host} from "./index";
import jwtDecode from "jwt-decode";

export const createType = async (type) => {
    const {data} = await $authHost.post('api/type', type)
    return data
}

export const deleteType = async (typeId) => {
    const { data } = await $authHost.delete(`api/type/${typeId}`);
    return data;
};

export const fetchTypes = async () => {
    const {data} = await $host.get('api/type')
    return data
}


export const deleteEvent = async (eventId) => {
    const { data } = await $authHost.delete(`api/globalEvent/${eventId}`);
    return data;
};

export const createEvent = async (event) => {
    console.log("data"+ event)
     const {data} = await $authHost.post('api/globalEvent', event)
    return data
}

export const fetchEvents = async (type_id, page, limit = 5) => {
    const {data} = await $host.get('api/globalEvent', {params: {
        type_id, page, limit
    }})
    return data
}

export const fetchOneEvent = async (event_id) => {
    const { data } = await $host.get(`api/globalEvent/${event_id}`);
    return data
}

// export const createDevice = async (device) => {
//     const {data} = await $authHost.post('api/device', device)
//     return data
// }

// export const createGlobalEvent = async (event) => {
//     const {data} = await $authHost.post('api/globalEvent', event)
//     console.log('2, ' + event)
//     return data
// }

// export const fetchGlobalEvents = async (type_id, page, limit= 5) => {
//     const {data} = await $host.get('api/globalEvent', {params: {
//              type_id, page, limit
//         }})
//         console.log('4, ' + type_id)
//     return data
// }

// export const fetchOneGlobalEvent = async (event_id) => {
//     const {data} = await $host.get('api/globalEvent/' + event_id)
//     console.log('3, ' + event_id)
//     return data
// }