import React, {useContext, useEffect, useState} from 'react';
import {BrowserRouter} from "react-router-dom";
import {Routes, Route, Redirect} from 'react-router-dom'
import AppRouter from './components/AppRouter';
import { authRoutes, publicRoutes } from './routes';
import MainPage from './pages/MainPage'
import NavBar from './components/NavBar';
import {Context} from "./index";
import {check} from "./http/userAPI";
import {Spinner} from "react-bootstrap";
import { observer } from 'mobx-react-lite';


const App = observer(() => {
  const isAuth=false 
  const {user} = useContext(Context)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
      check().then(data => {
          user.setUser(true)
          user.setIsAuth(false)
      }).finally(() => setLoading(false))
    }, [])  
    if (loading) {
      return <Spinner animation={"grow"}/>
    }

  return (
    <BrowserRouter>
      <NavBar></NavBar>
      <AppRouter></AppRouter>
    </BrowserRouter>
  );
})

export default App;
