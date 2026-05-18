import React, {useContext} from 'react';
import {Routes, Route, Redirect, Navigate, useNavigate } from 'react-router-dom'
import { authRoutes, publicRoutes } from '../routes';
import { MAIN_PAGE_ROUTE } from '../utils/consts';
import { Context } from '../index';
const AppRouter = () =>{
    const navigate = useNavigate();
    const {user} = useContext(Context)
    return(
        <Routes>
          {user.isAuth && authRoutes.map(({path, Component})=>
              <Route key = {path} path={path} element={<Component></Component>} exact/>
          )}
          {publicRoutes.map(({path, Component}) =>
              <Route key={path} path={path} element={<Component></Component>} exact/>
          )}
           <Route path="*" element={<Navigate to="/" />} /> 

           {/* ALARM */}
      </Routes> 
    );
};
export default AppRouter
