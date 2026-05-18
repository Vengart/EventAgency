import React, { useContext, useState } from 'react';
import { Container, Form } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import { useLocation, useNavigate } from "react-router-dom";
import { LOGIN_ROUTE, NOTIFY_ROUTE } from "../utils/consts";
import { login, registration } from "../http/userAPI";
import { observer } from "mobx-react-lite";
import { Context } from "../index";

const Auth = observer(() => {
    const { user } = useContext(Context);
    const location = useLocation();
    const navigate = useNavigate();
    const isLogin = location.pathname === LOGIN_ROUTE;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const click = async () => {
        try {
            let data;
            if (isLogin) {
                data = await login(email, password);
                user.setUser(data); // Сохраняем данные пользователя
                user.setIsAuth(true); // Устанавливаем состояние авторизации в true
            } else {
                data = await registration(email, password);
                // Ничего не делаем с текущим пользователем при регистрации нового менеджера
            }
            navigate(NOTIFY_ROUTE);
        } catch (e) {
            setError(e.response.data.message || 'Сталася помилка');
        }
    };

    return (
        <Container
            className="d-flex justify-content-center align-items-center"
            style={{ height: window.innerHeight - 54 }}
        >
            <Card style={{ width: 600, background: '#DAE7FF' }} className="p-5">
                <h2 className="text-center mb-4">
                    {isLogin ? 'Авторизація' : 'Зареєструвати нового менеджера'}
                </h2>
                <Form className="d-flex flex-column">
                    <Form.Control
                        className="mt-3"
                        placeholder="Email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Form.Control
                        className="mt-3"
                        placeholder="Пароль..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                    />
                    <Row className="mt-3 pl-3 pr-3 d-flex justify-content-between align-items-center">
                        {isLogin ? (
                            <div>
                                {/* Немає аккаунту? <NavLink to={REGISTRATION_ROUTE}></NavLink> */}
                            </div>
                        ) : (
                            <div>
                                {/* Є аккаунт? <NavLink to={LOGIN_ROUTE}>Увійти</NavLink> */}
                            </div>
                        )}
                        <Button variant="outline-success" onClick={click}>
                            {isLogin ? 'Увійти' : 'Зареєструвати'}
                        </Button>
                    </Row>
                    {error && <p className="text-danger mt-3">{error}</p>}
                </Form>
            </Card>
        </Container>
    );
});

export default Auth;





// const Auth = observer(() => {
    // const {user} = useContext(Context)
    // const location = useLocation()
    // const history = useHistory()
    // const isLogin = location.pathname === LOGIN_ROUTE
    // const [email, setEmail] = useState('')
    // const [password, setPassword] = useState('')

    // const click = async () => {
    //     try {
    //         let data;
    //         if (isLogin) {
    //             data = await login(email, password);
    //         } else {
    //             data = await registration(email, password);
    //         }
    //         user.setUser(user)
    //         user.setIsAuth(true)
    //         history.push(SHOP_ROUTE)
    //     } catch (e) {
    //         alert(e.response.data.message)
    //     }

    // }

    // return (
        // <Container
        //     className="d-flex justify-content-center align-items-center"
        //     style={{height: window.innerHeight - 54}}
        // >
        //     <Card style={{width: 600}} className="p-5">
        //         <h2 className="m-auto">{isLogin ? 'Авторизация' : "Регистрация"}</h2>
        //         <Form className="d-flex flex-column">
        //             <Form.Control
        //                 className="mt-3"
        //                 placeholder="Введите ваш email..."
        //                 value={email}
        //                 onChange={e => setEmail(e.target.value)}
        //             />
        //             <Form.Control
        //                 className="mt-3"
        //                 placeholder="Введите ваш пароль..."
        //                 value={password}
        //                 onChange={e => setPassword(e.target.value)}
        //                 type="password"
        //             />
        //             <Row className="d-flex justify-content-between mt-3 pl-3 pr-3">
        //                 {isLogin ?
        //                     <div>
        //                         Нет аккаунта? <NavLink to={REGISTRATION_ROUTE}>Зарегистрируйся!</NavLink>
        //                     </div>
        //                     :
        //                     <div>
        //                         Есть аккаунт? <NavLink to={LOGIN_ROUTE}>Войдите!</NavLink>
        //                     </div>
        //                 }
        //                 <Button
        //                     variant={"outline-success"}
        //                     onClick={click}
        //                 >
        //                     {isLogin ? 'Войти' : 'Регистрация'}
        //                 </Button>
        //             </Row>

        //         </Form>
        //     </Card>
        // </Container>
//     );
// });
