import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';
import { RouterLink, RouterOutlet } from '@angular/router';

interface User {
  id:number ; 
  name:string ; 
  email:string ; 
}

@Component({
  selector: 'app-perfil',
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})



export class Perfil {
userMap = new Map<number , User>([
    [ 1, {id:1,name:'Elbachir',email:'elbachir@gmail.com'} ],
    [ 2, {id:2 , name:'Marc',email:'marc@gmail.com'}],
]) ; 

userArray  = Array.from(this.userMap.values()) ; 


}
