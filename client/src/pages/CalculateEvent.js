import React, {useState} from 'react';
import {Button, Container} from "react-bootstrap";
import CreateGlobalEvent from "../components/modals/CreateGlobalEvent";

const CalculateEvent = () =>{
        // const [brandVisible, setBrandVisible] = useState(false)
        // const [typeVisible, setTypeVisible] = useState(false)
        const [globalEventVisible, setGlobalEventVisible] = useState(false)
    return (
        <Container className="d-flex flex-column">
            {/* <Button 
                variant={"outline-info"}
                className="mt-4 p-2"
                // onClick={() => setTypeVisible(true)}
            >
                 Добавить тип
            </Button>

            <Button
                variant={"outline-info"}
                className="mt-4 p-2"
                // onClick={() => setBrandVisible(true)}
            >
                Добавить бренд
            </Button> */}

            <Button
                variant={"outline-info"}
                className="mt-4 p-2"
                onClick={() => setGlobalEventVisible(true)}
            >
                Дадати подію
            </Button>
            <CreateGlobalEvent show={globalEventVisible} onHide={() => setGlobalEventVisible(false)}/>
        </Container>
        // <Container className="d-flex flex-column">
        //     <Button
        //         variant={"outline-dark"}
        //         className="mt-4 p-2"
        //         onClick={() => setTypeVisible(true)}
        //     >
        //         Добавить тип
        //     </Button>
        //     <Button
        //         variant={"outline-dark"}
        //         className="mt-4 p-2"
        //         onClick={() => setBrandVisible(true)}
        //     >
        //         Добавить бренд
        //     </Button>
        //     <Button
        //         variant={"outline-dark"}
        //         className="mt-4 p-2"
        //         onClick={() => setDeviceVisible(true)}
        //     >
        //         Добавить устройство
        //     </Button>
        //     <CreateBrand show={brandVisible} onHide={() => setBrandVisible(false)}/>
            // <CreateDevice show={deviceVisible} onHide={() => setDeviceVisible(false)}/>
        //     <CreateType show={typeVisible} onHide={() => setTypeVisible(false)}/>
        // </Container>
    );
}

export default CalculateEvent;