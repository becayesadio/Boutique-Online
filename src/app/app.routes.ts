import { Routes } from '@angular/router';
import { Home } from './home/home'; 
import { Contact } from './contact/contact';
import { Produits } from './produits/produits';
import { Categories } from './categories/categories';
import { Apropos } from './apropos/apropos';
import { Login } from './login/login';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'produits', component: Produits},
    {path: 'categories', component: Categories},
    {path: 'apropos', component: Apropos},
    {path: 'contact', component: Contact},
    {path: 'login', component: Login},
    {path: '', pathMatch:"full" ,redirectTo: 'home'},
];
