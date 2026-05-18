import React, { useContext } from 'react';
import { Context } from '../index';
import { Button } from 'react-bootstrap';
import { ADMIN_ROUTE, LOGIN_ROUTE, NOTIFY_ROUTE, REGISTRATION_ROUTE } from '../utils/consts';
import { useNavigate } from 'react-router-dom';
import {observer} from "mobx-react-lite";

const HRDepartment = observer(() => {
    const { user } = useContext(Context);
    const navigate = useNavigate();

    const logOut = () => {
        user.setUser({});
        user.setIsAuth(false);
        navigate(NOTIFY_ROUTE); 
    };

    return (
        <div className='container mt-3 text-white'>
            <h1 className='text-white mb-4'>Відділ кадрів</h1>
            <p className='fs-5'>
                Ласкаво просимо до відділу кадрів нашого агенства організації подій. Ми завжди шукаємо талановитих і енергійних професіоналів, які хочуть приєднатися до нашої команди. 
            </p>
            <p className='fs-5'>
                Наш відділ кадрів забезпечує організацію комунікації та координацію процесу працевлаштування нових <strong>менеджерів</strong>. Якщо ви зацікавлені в роботі з нами, будь ласка, зв'яжіться з нами для отримання додаткової інформації та запису на співбесіду.
            </p>
            <p className='fs-5'>
                <strong>Контактна інформація:</strong>
                <br/>
                <a href="tel:+380669352528" className='text-info' style={{ textDecoration: 'underline' }}>
                    +380 66 935 2528
                </a>
                <br/>
                <a href="mailto:hr@eventagencyfeeLLife.com?subject=Вакансія на роль менеджера" className='text-info' style={{ textDecoration: 'underline' }}>
                    hr@eventagencyfeeLLife.com
                </a>
            </p>
            <p className='fs-5'>
                Ми цінуємо кожного кандидата і з нетерпінням чекаємо можливості зустрітися з вами та обговорити вашу потенційну роль у нашій компанії.
            </p>
            <p className='fs-5'>
                <strong>Години прийняття заявок: </strong> Пн-Пт 9:00 - 18:00
            </p>
            <br></br>
            {user.isAuth ? (
                <div className="mt-2">
                <Button variant="outline-light" onClick={() => navigate(ADMIN_ROUTE)}>
                    Оновити інформацію щодо подій
                </Button>
                <Button
                    variant="outline-light"
                    onClick={() => navigate(REGISTRATION_ROUTE)}
                    className="ml-2"
                >
                    Зареєструвати нового менеджера
                </Button>
                <div className="mt-3">
                    <Button
                        variant="outline-light"
                        onClick={logOut}
                        // className="ml-2"
                    >
                        Вийти з аккаунту
                    </Button>
                </div>
            </div>
            ) : (
                <div className="mt-2">
                    <p className='fs-5'>
                        Якщо ви вже є частиною нашої команди менеджерів, будь ласка, увійдіть до системи, щоб отримати доступ до додаткової інформації та інструментів управління.
                    </p>
                    <Button variant="outline-light" style={{ outline: '2px solid white', padding: '10px' }} onClick={() => navigate(LOGIN_ROUTE)}>
                        Вхід для менеджерів
                    </Button>
                </div>
            )}
        </div>
    );
});

export default HRDepartment;




// {/* {user.isAuth ? (
//         <Nav className="ml-auto" style={{ color: 'white' }}>
//             <Button variant="outline-light" onClick={() => navigate(ADMIN_ROUTE)}>
//                 Додати нову інформацію
//             </Button>
//             <Button variant="outline-light" onClick={logOut} className="ml-2">
//                 Вийти
//             </Button>
//         </Nav>
//     ) : (
//         <Nav className="ml-auto" style={{ color: 'white' }}>
//             <Button variant="outline-light" onClick={() => navigate(LOGIN_ROUTE)}>
//                 Авторизація
//             </Button>
//         </Nav>
//     )} */}