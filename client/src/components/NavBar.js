import React, {useContext, useEffect, useState } from 'react';
import {Context} from "../index";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import {NavLink, useNavigate} from "react-router-dom";
import {ADMIN_ROUTE, LOGIN_ROUTE, MAIN_PAGE_ROUTE, NOTIFY_ROUTE} from "../utils/consts";
import {Button, Container, NavDropdown} from "react-bootstrap";
import { observer } from 'mobx-react-lite';
// import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image"
import ReactDOM from 'react-dom';
import ico from "../assets/ico.png"
import {fetchGlobalEvents, fetchTypes} from "../http/globalEventApi"
import EventTypes from './EventTypes';
import styled from 'styled-components';
import { NavDropdown as BootstrapNavDropdown } from 'react-bootstrap';

const NavBar = observer(() => {
    const { user } = useContext(Context);
    const navigate = useNavigate();
    const NavDropdown = styled(BootstrapNavDropdown)`
  .dropdown-toggle::after {
    display: none;
  }
`;

    const logOut = () => {
        user.setUser({});
        user.setIsAuth(false);
    };

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const yOffset = -55; // смещение вверх на 50 пикселей
            const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };


    const redirectToAndScroll = (route, sectionId) => {
        navigate(route); // Переадресація на потрібну сторінку
        // Чекаємо трохи, щоб сторінка відобразилась перед прокруткою
        setTimeout(() => {
            scrollToSection(sectionId); // Прокручуємо до потрібного елементу
        }, 100); // Затримка в мілісекундах, можна налаштувати відповідно до потреб
    };
    return (
        <Navbar style={{ backgroundColor: 'rgba(30, 30, 69, 0.7)' }} fixed="top">
            <Container>
                <NavLink style={{ color: '#FFFFFF' }} to={MAIN_PAGE_ROUTE}>
                    <Image src={ico} style={{ width: '40px', height: '40px' }} />
                </NavLink>
                <Nav className="ml-auto" style={{ color: 'white' }}>
                    {/* Викликаємо redirectToAndScroll при натисканні */}
                    <Button variant="outline-light" onClick={() => redirectToAndScroll(MAIN_PAGE_ROUTE, 'globalEventNews')}>
                        Попередні проекти
                    </Button>
                </Nav>
                <Nav className="ml-auto" style={{ color: 'white' }}>
                    <NavDropdown
                        title={<span style={{ color: 'white', zIndex: 1000, color: 'white', fontSize: '1.0rem', outline: '1px solid white', padding: '7px', paddingLeft: '15px', paddingRight: '15px', marginBottom: '50px', textAlign: 'center', borderRadius: '5px'}}>Події</span>}
                        >
                        <EventTypes></EventTypes>
                    </NavDropdown>
                </Nav>
                <Nav className="ml-auto" style={{ color: 'white' }}>
                    <Button variant="outline-light" onClick={() => navigate(NOTIFY_ROUTE)}>
                        Про нас
                    </Button>
                </Nav>
                
            </Container>
        </Navbar>
    );
});

export default NavBar;




// {/* {user.isAuth ? (
//                     <Nav className="ml-auto" style={{ color: 'white' }}>
//                         <Button variant="outline-light" onClick={() => navigate(ADMIN_ROUTE)}>
//                             Додати нову інформацію
//                         </Button>
//                         <Button variant="outline-light" onClick={logOut} className="ml-2">
//                             Вийти
//                         </Button>
//                     </Nav>
//                 ) : (
//                     <Nav className="ml-auto" style={{ color: 'white' }}>
//                         <Button variant="outline-light" onClick={() => navigate(LOGIN_ROUTE)}>
//                             Авторизація
//                         </Button>
//                     </Nav>
//                 )} */}





// {/* <NavDropdown.Item href="#action/3.1"></NavDropdown.Item> */}
//                         {/* <NavDropdown.Item href="#action/3.2">Організувати корпоротив</NavDropdown.Item>
//                         <NavDropdown.Item href="#action/3.3">Організувати дитячий ранок</NavDropdown.Item>
//                         <NavDropdown.Item href="#action/3.3">Організувати відпустку</NavDropdown.Item>
//                         <NavDropdown.Item href="#action/3.3">Організувати екскурсію по місту</NavDropdown.Item>
//                         <NavDropdown.Item href="#action/3.3">Організувати заплив на судні</NavDropdown.Item> */}
//                         {/* Добавьте здесь другие элементы, если необходимо */}


// <Navbar bg="dark" variant="dark">
        //     <Container>
        //         <NavLink style={{color:'white'}} to={SHOP_ROUTE}>КупиДевайс</NavLink>
        //         {user.isAuth ?
        //             <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button
        //                     variant={"outline-light"}
        //                     onClick={() => history.push(ADMIN_ROUTE)}
        //                 >
        //                     Админ панель
        //                 </Button>
        //                 <Button
        //                     variant={"outline-light"}
        //                     onClick={() => logOut()}
        //                     className="ml-2"
        //                 >
        //                     Выйти
        //                 </Button>
        //             </Nav>
        //             :
        //             <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button variant={"outline-light"} onClick={() => history.push(LOGIN_ROUTE)}>Авторизация</Button>
        //             </Nav>
        //         }
        //     </Container>
        // </Navbar>





        // <NavLink style={{color: '#FFFFFF'}} to={MAIN_PAGE_ROUTE}>
        //             <Image src = {ico} style={{ width: '40px', height: '40px' }} ></Image>
        //         </NavLink>
        //         <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button variant={"outline-light"} 
        //                 onClick={() => navigate(LOGIN_ROUTE)}
        //                 // onClick={() => user.setIsAuth(true)}
        //                 >Створити локальний заход</Button>
        //             </Nav>
        //             <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button variant={"outline-light"} 
        //                 onClick={() => navigate(ADMIN_ROUTE)}
        //                 >Створити глобальни заход</Button>
        //             </Nav>
        //         {user.isAuth ?
        //             <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button
        //                     variant={"outline-light"}
        //                     onClick={() => navigate(ADMIN_ROUTE)}
        //                 >
        //                     Налаштування акаунту
        //                 </Button>
        //                 <Button
        //                     variant={"outline-light"}
        //                     // onClick={() => logOut()}
        //                     onClick={() => logOut()}
        //                     className="ml-2"
        //                 >
        //                     Вийти
        //                 </Button>
        //             </Nav>
        //             :
        //             <Nav className="ml-auto" style={{color: 'white'}}>
        //                 <Button variant={"outline-light"} 
        //                 onClick={() => navigate(LOGIN_ROUTE)}
        //                 // onClick={() => user.setIsAuth(true)}
        //                 >Авторизація</Button>
        //             </Nav>
        //         }