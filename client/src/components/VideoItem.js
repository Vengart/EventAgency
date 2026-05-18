import React, {useContext, useState} from 'react';
import {observer} from "mobx-react-lite";
import {Context} from "../index";
import {Card, Col} from "react-bootstrap";
import Image from "react-bootstrap/Image"
import concert from "../assets/concert.jpg"
import {Row} from "react-bootstrap";
import GlobalEventItem from "./GlobalEventItem"
import video from '../assets/Promo_Soundless.mp4'
import styled from 'styled-components';
import {Button} from "react-bootstrap";
import {useNavigate} from 'react-router-dom'
import {NOTIFY_ROUTE} from "../utils/consts";
import СreateEvent from "./modals/CreateEvent";



const Content = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
`;


const VideoItem = observer(() => {
    // const {device} = useContext(Context)
    const navigate = useNavigate()
    const [globalEventVisible, setGlobalEventVisible] = useState(false)
    return (
        <div id="videoItem">
            <Row className="d-flex" style={{ position: 'relative', height: '100vh' }}>
                <video src={video} autoPlay loop muted style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover', // Опционально: чтобы видео занимало весь контейнер, сохраняя пропорции
                    zIndex: 0,
                    // position: 'absolute', // Добавлено чтобы видео было на заднем плане
                    top: 0,
                    left: 0,
                }}></video>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Полупрозрачный черный цвет
                    zIndex: 1,
                }}></div>
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    zIndex: 2, // Текст поверх оверлея
                    fontSize: '2rem',
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
                }}>
                    <Button variant="outline-light" onClick={() => navigate(NOTIFY_ROUTE)} style={{ fontSize: '1.3rem' }}>
                        Натисніть...<br/>щоб відчути життя
                    </Button>
                            <br></br>
                            <СreateEvent show={globalEventVisible} onHide={() => setGlobalEventVisible(false)}/>
                    {/* <Button variant={"outline-light"} 
                            onClick={() => navigate(NOTIFY_ROUTE)}
                            > івент</Button> */}
                </div>
            </Row>
        </div>
    );
});

export default VideoItem;





{/* <Row className="d-flex" style={{ position: 'relative', height: '100vh' }}>
            <video src={video} autoPlay loop muted style={{ width: '100%', height: '100%' }}></video>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Полупрозрачный черный цвет
                zIndex: 1,
            }}></div>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'white',
                zIndex: 2, // Текст поверх оверлея
                fontSize: '2rem',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
            }}>
                Планируется кнопка для перехода на контактную информацию с менеджерами
            </div>
    </Row> */}