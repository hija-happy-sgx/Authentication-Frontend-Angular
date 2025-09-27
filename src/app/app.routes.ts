import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { UserView } from './pages/user-view/user-view';
import { Register } from './pages/register/register';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: '',
        children: [
            {
                path:'user-list',
                component: UserView
            }
        ]
    }
];


