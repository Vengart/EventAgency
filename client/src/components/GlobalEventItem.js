import React, { useEffect, useState } from 'react';
import { Card, Col, Row } from "react-bootstrap";
import Image from "react-bootstrap/Image";
import { useNavigate } from 'react-router-dom';
import { GLOBALEVENT_ROUTE } from '../utils/consts';
import { fetchTypes } from '../http/globalEventApi';

const GlobalEventItem = ({ event, index }) => {
    const navigate = useNavigate();
    const [eventType, setEventType] = useState('');

    useEffect(() => {
        fetchEventType(event.type_id);
    }, [event.type_id]);

    const fetchEventType = (typeId) => {
        if (typeId) {
            fetchTypes().then(types => {
                const eventType = types.find(type => type.type_id === typeId);
                if (eventType) {
                    setEventType(eventType.naming);
                }
            });
        }
    };

    const renderDescription = () => {
        const maxLength = 50; // Max length before truncation
        if (event.description.length > maxLength) {
            return event.description.slice(0, maxLength) + '...';
        }
        return event.description;
    };

    const renderTitle = () => {
        const maxLength = 35; // Max length before truncation
        if (event.title.length > maxLength) {
            return event.title.slice(0, maxLength) + '...';
        }
        return event.title;
    };

    const imagePosition = index % 2 === 0 ? 'right' : 'left'; // Using index for positioning

    return (
        <Row className="mt-3 ml-2" onClick={() => navigate(GLOBALEVENT_ROUTE + '/' + event.event_id)}>
            <Col md={4} className={imagePosition === 'left' ? 'order-md-1' : 'order-md-2'}>
                {event.img && (
                    <Card style={{ cursor: 'pointer' }} border="light">
                        <div style={{ maxHeight: 200, overflow: 'hidden' }}>
                            <Image
                                src={process.env.REACT_APP_API_URL + event.img}
                                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                fluid
                            />
                        </div>
                    </Card>
                )}
            </Col>
            <Col md={event.img ? 8 : 12} className={imagePosition === 'left' ? 'order-md-2' : 'order-md-1'}>
                <Card
                    style={{
                        cursor: 'pointer',
                        minHeight: '200px', // Minimum height to maintain alignment
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'flex-start',
                        backgroundColor: '#F0FEFF', // Sky color
                    }}
                    border="light"
                >
                    <div className="text-black p-2">
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{renderTitle()}</div>
                        <div>
                            <p>
                                Тип події: {eventType}
                                <br />
                                Адреса: {event.location}
                                <br />
                                Дата проведення: {event.date}
                            </p>
                        </div>
                        <div>{renderDescription()}</div>
                    </div>
                </Card>
            </Col>
            <Col md={4} className={imagePosition === 'right' ? 'order-md-3' : 'order-md-3'}>
            </Col>
        </Row>
    );
};

export default GlobalEventItem;




// <Col md={1} className={"mt-3"} onClick={() => history.push(DEVICE_ROUTE + '/' + device.id)}>
        //     <Card style={{width: 150, cursor: 'pointer'}} border={"light"}>
        //         <Image width={150} height={150} src={process.env.REACT_APP_API_URL + device.img}/>
        //         <div className="text-black-50 mt-1 d-flex justify-content-between align-items-center">
        //             <div>Samsung...</div>
                    // <div className="d-flex align-items-center">
                    //     <div>{device.rating}</div>
                    //     <Image width={18} height={18} src={star}/>
                    // </div>
        //         </div>
        //         <div>{device.name}</div>
        //     </Card>
        // </Col>

// {globalEvent.events.map(event =>
//     <Card
//         style={{cursor:'pointer'}}
//         active={event.event_id === globalEvent.selectedEvent.event_id}
//         className="p-3"
//         onClick={() => globalEvent.selectedEvent(event)}
//         key={event.event_id}
//         border={event.event_id === globalEvent.selectedEvent.event_id ? 'danger' : 'light'}
//     >
//         {event.title}
//     </Card>
// )}