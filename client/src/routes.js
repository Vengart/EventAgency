import Admin from "./pages/Admin"
import Notify from "./pages/Notify"
import MainPage from "./pages/MainPage"
import Auth from './pages/Auth'
import GlobalEventPage from './pages/GlobalEventPage'
import { ADMIN_ROUTE, LOGIN_ROUTE, NOTIFY_ROUTE, REGISTRATION_ROUTE, MAIN_PAGE_ROUTE, GLOBALEVENT_ROUTE } from "./utils/consts"

export const authRoutes = [
    {
        path: ADMIN_ROUTE,
        Component: Admin
    },
    // {
    //     path: NOTIFY_ROUTE,      YUJNBAF+AFEIOFJIWEJGOIJWEOIGJOEWJGOJEWGJEWJGOIJEWOIGJIWOEGJIOWEJGOIWJEOIGJWIEOGJOIEWJGIOWJEGOIJEWOIGJEWOIGJEWOJGOIWEGJOIWEGJIOWEJGIOWEJGOIJWEIOG
    //     Component: Notify        разкоменть этот и закоменть снизу
    // },
    // {
    //     path: LOCAL_IVENT_ROUTE + '/:id',
    //     Component: Notify
    // }
]

export const publicRoutes = [
    {
        path: MAIN_PAGE_ROUTE,
        Component: MainPage
    },
    {
        path: LOGIN_ROUTE,
        Component: Auth
    },
    {
        path: REGISTRATION_ROUTE,
        Component: Auth
    },
    {
        path: NOTIFY_ROUTE,
        Component: Notify
    },
    {
        path: GLOBALEVENT_ROUTE + '/:event_id',
        Component: GlobalEventPage
    }
]