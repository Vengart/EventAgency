import React, { useState, useContext, useEffect } from 'react';
import Contacts from '../components/Contacts';
import HRDepartment from '../components/HRDepartment';
import { Context } from '../index';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { LOGIN_ROUTE, ADMIN_ROUTE } from '../utils/consts';

const Notify = () => {
    const [selectedSection, setSelectedSection] = useState('contacts');
    const navigate = useNavigate();
    const { user } = useContext(Context);
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if(hour >= 22&&hour<24 || hour < 4){
            setGreeting('Добрий вечір');
        } else if (hour < 12) {
            setGreeting('Доброго ранку');
        } else if (hour < 18) {
            setGreeting('Добрий день');
        } else if (hour < 22) {
            setGreeting('Добрий вечір');
        }
        else{
            setGreeting('error');
        }
    }, []);

    const renderSection = () => {
        switch (selectedSection) {
            case 'contacts':
                return <Contacts />;
            case 'hr':
                return <HRDepartment />;
            default:
                return <Contacts />;
        }
    };

    const truncateEmail = (email) => {
        if (email.length > 8) {
            return email.slice(0, 16) + '...';
        }
        return email;
    };

    return (
        <div className='d-flex' style={{ paddingTop: '50px' }}>
            <div className='bg-info p-3 d-flex flex-column justify-content-between' style={{ width: '210px', position: 'fixed', top: 55, left: 0, height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
                <ul className='list-unstyled' style={{ textAlign: 'center', padding: 0 }}>
                    <li className='mb-3'>
                        <button className='btn btn-link text-white w-100' style={{ outline: '2px solid white', padding: '10px' }} onClick={() => setSelectedSection('contacts')}>
                            Зв'язатися з нами
                        </button>
                    </li>
                    <li className='mb-3'>
                        <button className='btn btn-link text-white w-100' style={{ outline: '2px solid white', padding: '10px' }} onClick={() => setSelectedSection('hr')}>
                            Відділ кадрів
                        </button>
                    </li>
                </ul>
                {user.isAuth && (
                    <li className='mt-auto mb-3' style={{ listStyleType: 'none' }}>
                        <p style={{ color: 'white', fontSize: '1.0rem', outline: '2px solid white', padding: '10px', marginBottom: '50px', textAlign: 'center', borderRadius: '10px' }}>
                            {greeting}, <br /><strong>{truncateEmail(user.user.email)}</strong>
                        </p>
                    </li>
                )}
            </div>

            <div className='flex-grow-1' style={{ marginLeft: '250px' }}>
                {renderSection()}
            </div>
        </div>
    );
};

export default Notify;
