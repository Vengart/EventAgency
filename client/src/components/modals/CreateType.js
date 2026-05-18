import React, { useContext, useState } from 'react';
import Modal from "react-bootstrap/Modal";
import { Button, Form, Alert } from "react-bootstrap";
import { Context } from "../../index";
import { createType } from "../../http/globalEventApi";
import { ADMIN_ROUTE } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';

const CreateType = ({ show, onHide }) => {
    const { event } = useContext(Context);
    const navigate = useNavigate();
    const [value, setValue] = useState('');
    const [error, setError] = useState('');

    const addType = () => {
        if (!value) {
            setError('Поле "назва типу" обов\'язкове для заповнення.');
            return;
        }

        createType({ naming: value }).then(data => {
            event.setTypes([...event.types, data]);
            setValue('');
            setError('');
            onHide();
            navigate(ADMIN_ROUTE);
        }).catch(() => {
            setError('Сталася помилка під час створення типу. Будь ласка, спробуйте знову.');
        });
    };

    return (
        <Modal
            show={show}
            onHide={() => {
                onHide();
                setError('');
            }}
            centered
        >
            <Modal.Header style={{ background: '#DAE7FF' }} closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Додати тип
                </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: '#DAE7FF' }}>
            {error && <Alert variant="danger">{error}</Alert>}
                <Form>
                    <Form.Control
                        value={value}
                        onChange={e => setValue(e.target.value)}
                        placeholder={"Введіть назву типу"}
                    />
                </Form>
            </Modal.Body>
            <Modal.Footer style={{ background: '#DAE7FF' }}>
                <Button variant="outline-danger" onClick={onHide}>Скасувати</Button>
                <Button variant="outline-success" onClick={addType}>Додати</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CreateType;
