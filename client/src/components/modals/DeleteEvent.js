import React, { useContext, useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Dropdown, DropdownButton } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';
import { deleteEvent as apiDeleteEvent, fetchEvents } from '../../http/globalEventApi';
import { Context } from '../../index';
import { ADMIN_ROUTE } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';

const DeleteEvent = observer(({ show, onHide }) => {
    const { event } = useContext(Context);
    const navigate = useNavigate();
    const [selectedEventId, setSelectedEventId] = useState(null);
    const [selectedEventTitle, setSelectedEventTitle] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchEvents(null, currentPage, event.limit).then((data) => {
            event.setEvents(data.rows);
            setTotalPages(Math.ceil(data.count / event.limit));
        });
    }, [currentPage, event.limit, event]);

    const handleDelete = async () => {
        if (selectedEventId) {
            try {
                await apiDeleteEvent(selectedEventId);
                event.deleteEvent(selectedEventId);
                setSelectedEventId(null);
                setSelectedEventTitle('');
                onHide();
                navigate(ADMIN_ROUTE);
            } catch (error) {
                console.error('Error deleting event:', error);
            }
        }
    };

    const handleSelect = (eventId, eventTitle) => {
        setSelectedEventId(eventId);
        setSelectedEventTitle(eventTitle);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton style={{ background: '#DAE7FF' }}>
                <Modal.Title id="contained-modal-title-vcenter">
                    Видалення події
                </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: '#DAE7FF' }}>
                <DropdownButton
                    id="dropdown-basic-button"
                    title={selectedEventTitle || 'Виберіть івент, щоб видалити'}
                >
                    {event.events.map((eventItem) => (
                        <Dropdown.Item
                            key={eventItem.event_id}
                            onClick={() => handleSelect(eventItem.event_id, eventItem.title)}
                        >
                            {eventItem.title}
                        </Dropdown.Item>
                    ))}
                </DropdownButton>
                <div className="mt-3">
                <p>Нумерація сторінок:</p>
                    {Array.from({ length: totalPages }, (_, index) => (
                        <Button
                            key={index}
                            variant="outline-primary"
                            className="mx-1"
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </Button>
                    ))}
                </div>
            </Modal.Body>
            <Modal.Footer style={{ background: '#DAE7FF' }}>
                <Button variant="outline-danger" onClick={onHide}>
                    Скасувати
                </Button>
                <Button
                    variant="outline-success"
                    onClick={handleDelete}
                    disabled={!selectedEventId}
                >
                    Видалити
                </Button>
            </Modal.Footer>
        </Modal>
    );
});

export default DeleteEvent;
