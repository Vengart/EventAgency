import React, { useEffect, useState } from 'react';
import { Col, Container, Image, Row, Card } from "react-bootstrap";
import { useParams } from 'react-router-dom';
import { fetchOneEvent, fetchTypes } from '../http/globalEventApi';

const GlobalEventPage = () => {
    const [event, setEvent] = useState({});
    const [eventType, setEventType] = useState('');

    const { event_id } = useParams();

    useEffect(() => {
        fetchOneEvent(event_id).then(data => setEvent(data));
    }, [event_id]);

    useEffect(() => {
        if (event.type_id) {
            fetchTypes().then(types => {
                const eventType = types.find(type => type.type_id === event.type_id);
                if (eventType) {
                    setEventType(eventType.naming);
                }
            });
        }
    }, [event]);

    const renderMedia = () => {
        if (event.img) {
            return (
                <Image
                    src={process.env.REACT_APP_API_URL + event.img}
                    fluid
                    style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
            );
        } else if (event.video) {
            return (
                <video
                    controls
                    style={{ maxWidth: '100%', maxHeight: '100%' }}
                    src={process.env.REACT_APP_API_URL + event.video}
                ></video>
            );
        }
        return null;
    };

    const calculateMarginTop = () => {
        if (event.img || event.video) {
            return '10px';
        }
        return '10px';
    };

    return (
        <Container style={{ paddingTop: '70px' }}>
            <Row md = {1}>
                {/* Левая верхняя часть - общая информация */}
                <Col md={6}>
                    <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '1rem', wordWrap: 'break-word' }}>{event.title}</h2>
                    <div style={{ color: 'white', fontSize: '1rem', lineHeight: '1.6', wordWrap: 'break-word' }}>
                        <span style={{ fontWeight: 'bold' }}>Тип:</span> {eventType}
                        <br />
                        <span style={{ fontWeight: 'bold' }}>Адреса:</span> {event.location}
                        <br />
                        <span style={{ fontWeight: 'bold' }}>Дата проведення:</span> {event.date}
                        <br />
                    </div>
                    <Card
                        style={{
                            minHeight: '432px', // Минимальная высота 350px, если нет описания
                            maxHeight: 'auto',
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            backgroundColor: '#fff', // Белый цвет фона для карточки
                            padding: '1rem',
                            marginTop: calculateMarginTop(), // Отрицательный отступ сверху в зависимости от наличия медиа
                            wordWrap: 'break-word',
                            backgroundColor: '#F0FEFF' // Перенос слов при необходимости
                        }}
                        border="light"
                    >
                        <div style={{ fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '100%' }}>
                            {event.description}
                        </div>
                    </Card>
                </Col>
                {/* Правая верхняя часть - картинка или видео */}
                <Col md={6}>
                <div className="mt-1">
                {renderMedia()}
                </div>
                 <div className="mt-1"> 
                    {event.img && event.video && (
                        <video
                            controls
                            style={{ maxWidth: '100%', maxHeight: '100%' }}
                            src={process.env.REACT_APP_API_URL + event.video}
                        ></video>
                    )}
                    </div>
                </Col>
            </Row>
            <Row > {/* Уменьшенный отступ */}
                {/* Левая нижняя часть - описание в белой карточке */}
                <Col md={6}>
                    
                </Col>
                {/* Правая нижняя часть - видео, если есть картинка */}
                <Col md={6}>
                    
                </Col>
            </Row>
        </Container>
    );
};

export default GlobalEventPage;
