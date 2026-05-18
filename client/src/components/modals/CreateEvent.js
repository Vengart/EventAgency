import React, {useContext, useEffect, useState} from 'react';
import Modal from "react-bootstrap/Modal";
import {Button, Dropdown, Form, Alert} from "react-bootstrap";
import {Context} from "../../index";
import {createEvent, fetchTypes} from "../../http/globalEventApi";
import {observer} from "mobx-react-lite";

const CreateEvent = observer(({ show, onHide }) => {
    const { event } = useContext(Context);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [imgFile, setImgFile] = useState(null);
    const [videoFile, setVideoFile] = useState(null);
    const [error, setError] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        fetchTypes().then(data => event.setTypes(data));
    }, [event]);

    const selectImgFile = e => {
        setImgFile(e.target.files[0]);
    };

    const selectVideoFile = e => {
        setVideoFile(e.target.files[0]);
    };

    const addGlobalEvent = () => {
        if (!title || !description) {
            setError('Потрібно заповнити всі обов\'язкові поля: назва, опис та тип.');
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('img', imgFile);
        formData.append('video', videoFile);
        formData.append('type_id', event.selectedType.type_id || null);
        formData.append('location', location);
        formData.append('date', date);

        createEvent(formData).then(data => {
            // event.setEvents([...event.evnets, data]);
            onHide();
            setError('');
        }).catch(() => {
            setError('Сталася помилка під час створення події. Будь ласка, спробуйте знову.');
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
            dialogClassName="modal-90w"
        >
            <Modal.Header style={{ background: '#DAE7FF' }} closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Додати подію
                </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: '#DAE7FF' }}>
                {error && <Alert variant="danger">{error}</Alert>}
                <Form>
                    <Dropdown className="mt-2 mb-2">
                        <Dropdown.Toggle>{event.selectedType.naming || "Оберить тип"}</Dropdown.Toggle>
                        <Dropdown.Menu>
                            {event.types.map(type =>
                                <Dropdown.Item
                                    onClick={() => event.setSelectedType(type)}
                                    key={type.type_id}
                                >
                                    {type.naming}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    <Form.Control
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        className="mt-3"
                        placeholder="Назва події"
                    />
                    <Form.Control
                        as="textarea"
                        rows={5}
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="mt-3"
                        placeholder="Опис події"
                    />
                    <Form.Control
                        value={location}
                        onChange={e => setLocation(e.target.value)}
                        className="mt-3"
                        placeholder="Адреса"
                    />
                    <Form.Control
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="mt-3"
                    />
                    <hr />
                    <h5>Зображення</h5>
                    <Form.Control style={{ background: '#DAE7FF' }}
                        className="mt-3"
                        type="file"
                        onChange={selectImgFile}
                    />
                    <hr />
                    <h5>Відео</h5>
                    <Form.Control style={{ background: '#DAE7FF' }}
                        className="mt-3"
                        type="file"
                        onChange={selectVideoFile}
                    />
                    <hr />
                </Form>
            </Modal.Body>
            <Modal.Footer style={{ background: '#DAE7FF' }}>
                <Button variant="outline-danger" onClick={() => {
                    onHide();
                    setError('');
                }}>Скасувати</Button>
                <Button variant="outline-success" onClick={addGlobalEvent}>Додати</Button>
            </Modal.Footer>
        </Modal>
    );
});

export default CreateEvent;
