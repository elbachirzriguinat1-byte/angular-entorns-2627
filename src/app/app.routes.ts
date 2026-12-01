import { Routes } from '@angular/router';
import { Botiga } from './bindings/botiga/botiga';
import { Inici } from './pages/inici/inici';



/* aoo.routes.ts -- fitxer on definirem les routes i les mostrarem amb <Routeroutlet>*/
/*routerlink + routerLinkActive*/
/*casos especiales -- routas vacias, ruta 404, rutes redireccio, ruta ***/  


export const routes: Routes = [
    {
        path : '',component : Inici ,title:'Iniciiiiiii'
    }
    ,
    {
        path:'/botiga', component:Botiga, title:'Botiga de pere '
    }
    ,{ path: 'botiga', component: Botiga }

    ,{
        path:'users/:id',
    }
];
