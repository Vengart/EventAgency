import React, {useState} from 'react';
import {Button, Container} from "react-bootstrap";
import СreateEvent from "../components/modals/CreateEvent";
import CreateType from '../components/modals/CreateType';
import DeleteType from '../components/modals/DeleteType';
import DeleteEvent from '../components/modals/DeleteEvent';

const Admin = () =>{
        // const [brandVisible, setBrandVisible] = useState(false)
        const [typeVisible, setTypeVisible] = useState(false)
        const [deleteTypeVisible, setDeleteTypeVisible] = useState(false);
        const [globalEventVisible, setGlobalEventVisible] = useState(false)
        const [deleteEventVisible, setDeleteEventVisible] = useState(false);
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
            <br></br>
            <br></br>
            <Button 
                variant={"outline-info"}
                className="mt-4 p-2"
                onClick={() => setTypeVisible(true)}
            >
                 Додати тип
            </Button>
            <Button
                variant={"outline-info"}
                className="mt-2 p-2"
                onClick={() => setDeleteTypeVisible(true)}
            >
                Видалити тип
            </Button>
            <Button
                variant={"outline-info"}
                className="mt-5 p-2"
                onClick={() => setGlobalEventVisible(true)}
            >
                Додати подію
            </Button>
            <Button
                variant={"outline-info"}
                className="mt-2 p-2"    
                onClick={() => setDeleteEventVisible(true)}
            >
                Видалити подію
            </Button>

            <CreateType show={typeVisible} onHide={() => setTypeVisible(false)}/>
            <DeleteType show={deleteTypeVisible} onHide={() => setDeleteTypeVisible(false)} />
            <СreateEvent show={globalEventVisible} onHide={() => setGlobalEventVisible(false)}/>
            <DeleteEvent show={deleteEventVisible} onHide={() => setDeleteEventVisible(false)} />
        </Container>
    );
}

export default Admin;