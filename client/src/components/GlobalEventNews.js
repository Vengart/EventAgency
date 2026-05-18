import React, {useContext} from 'react';
import {observer} from "mobx-react-lite";
import {Context} from "../index";
import {Card, Col} from "react-bootstrap";
import Image from "react-bootstrap/Image"
import concert from "../assets/concert.jpg"
import {Row} from "react-bootstrap";
import GlobalEventItem from "./GlobalEventItem"

const GlobalEventNews = observer(() => {
    const { event } = useContext(Context);

    return (
        <div id="globalEventNews">
            <Row className="d-flex">
                {event.events.map((event, index) => ( // Mapping with index
                    <Col key={index} md={12} className="mt-3">
                        <GlobalEventItem event={event} index={index} /> {/* Passing index */}
                    </Col>
                ))}
            </Row>
        </div>
    );
});

export default GlobalEventNews;


// <Col md={1} className={"mt-3"} 
        // // onClick={() => history.push(DEVICE_ROUTE + '/' + device.id)}
        // >
        // <Card style={{width: 507, cursor: 'pointer', border: 'solid', borderWidth:'4px',}} border={"light"} >
        //     <Image width={500} height={250} 
        //     src={concert}
        //     // src={process.env.REACT_APP_API_URL + device.img}
        //     />
        //     <div className="text-black-50 mt-1 d-flex justify-content-between align-items-center">
        //         <div>Концерт Rammstein</div>
        //         <div className="d-flex align-items-center">
        //             <div>11.03.25</div>
        //         </div>
        //     </div>
        //     <div>Німецький індастріал-метал гурт виступить із разовим концертом на стадіоні...</div>
        // </Card>
        // </Col>