import React, {useContext, useState, useEffect} from 'react';
import {Col, Container, Form} from "react-bootstrap";
// import Card from "react-bootstrap/Card";
// import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
// import {NavLink, useLocation, useHistory} from "react-router-dom";
// import {LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE} from "../utils/consts";
// import {login, registration} from "../http/userAPI";
import {observer} from "mobx-react-lite";
import {Context} from "../index";
import EventTypes from "../components/EventTypes"
import EventNews from "../components/GlobalEventNews"
import Image from "react-bootstrap/Image"
import map from "../assets/map.png"
import calendar from "../assets/calendar.png"
import GlobalEventNews from '../components/GlobalEventNews';
import video from '../assets/Заставка.mp4'
import VideoItem from '../components/VideoItem';
import GlobalEventPage from './GlobalEventPage';
import GlobalEventItem from '../components/GlobalEventItem';
import {fetchEvents, fetchGlobalEvents, fetchTypes} from "../http/globalEventApi"
import Pages from '../components/Pages';

const MainPage = observer(() =>{
    const {event} = useContext(Context)

    useEffect(() => {
        fetchTypes().then(data => event.setTypes(data))
        fetchEvents().then(data => {
            event.setEvents(data.rows)
            event.setTotalCount(data.count)
        })
    }, [])

    useEffect(() => {
        // Викликаємо resetFilters для скасування фільтрів
        event.setSelectedType({});
    }, []);
    
    useEffect(() => {
        fetchEvents(event.selectedType.type_id, event.page, event.limit).then(data => {
            event.setEvents(data.rows)
            event.setTotalCount(data.count)
        })
    }, [event.page, event.selectedType])


    return(
        <Container>
            {/* <Row>
                <Col md = {3}>
                    <Image className="p-0 border border-4 border-danger mt-3 mr-3" src = {map} fluid rounded></Image>
                </Col>
                <Col md = {6}>
                    <EventTypes>
                    </EventTypes>
                    <GlobalEventNews></GlobalEventNews>
                </Col>
                <Col md = {3}>
                    <Image className="p-0 border border-4 border-danger mt-3 mr-3" src = {calendar} fluid rounded></Image>
                </Col>
            </Row> */}
            <Row className="justify-content-center">
                <VideoItem></VideoItem>
                {/* <EventTypes></EventTypes> */}
                {/* {console.log('8, ' + event)} */}
                <GlobalEventNews></GlobalEventNews>    
            </Row>
            <Pages></Pages>
        </Container>
    );
})


export default MainPage;    