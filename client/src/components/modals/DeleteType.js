import React, { useContext, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form, Dropdown, DropdownButton } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';
import { deleteType as apiDeleteType } from '../../http/globalEventApi';
import { Context } from '../../index';
import { ADMIN_ROUTE } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';

const DeleteType = observer(({ show, onHide }) => {
    const { event } = useContext(Context);
    const navigate = useNavigate();
    const [selectedTypeId, setSelectedTypeId] = useState(null);
    const [selectedTypeName, setSelectedTypeName] = useState('');

    const handleDelete = async () => {
        if (selectedTypeId) {
            try {
                await apiDeleteType(selectedTypeId);
                event.deleteType(selectedTypeId);
                setSelectedTypeId(null);
                setSelectedTypeName('');
                onHide();
                navigate(ADMIN_ROUTE);
            } catch (error) {
                console.error('Error deleting type:', error);
            }
        }
    };

    const handleSelect = (typeId, typeName) => {
        setSelectedTypeId(typeId);
        setSelectedTypeName(typeName);
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton style={{ background: '#DAE7FF' }}>
                <Modal.Title id="contained-modal-title-vcenter">
                    Видалення типу
                </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: '#DAE7FF' }}>
                <Form>
                    <DropdownButton
                        id="dropdown-basic-button"
                        title={selectedTypeName || "Виберіть тип для видалення"}
                    >
                        {event.types.map((type) => (
                            <Dropdown.Item
                                key={type.type_id}
                                onClick={() => handleSelect(type.type_id, type.naming)}
                            >
                                {type.naming}
                            </Dropdown.Item>
                        ))}
                    </DropdownButton>
                </Form>
            </Modal.Body>
            <Modal.Footer style={{ background: '#DAE7FF' }}>
                <Button variant="outline-danger" onClick={onHide}>Скасувати</Button>
                <Button variant="outline-success" onClick={handleDelete} disabled={!selectedTypeId}>
                    Видалити
                </Button>
            </Modal.Footer>
        </Modal>
    );
});

export default DeleteType;