import {Component, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatButton, MatMiniFabButton} from '@angular/material/button';
import {MatError, MatFormField, MatLabel, MatPrefix} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatIcon,
    MatMiniFabButton,
    MatFormField,
    MatFormField,
    MatInput,
    MatLabel,
    MatPrefix,
    MatButton,
    FormsModule,
    MatError
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  protected character = {
    type: '',
    name: '',
    description: '',
  }

  private readonly characters = [
    {
      type: 'Niño',
      name: '',
      description: 'Este personaje es un niño valiente y curioso, siempre listo para explorar nuevos mundos y aprender cosas nuevas. Su espíritu aventurero lo lleva a descubrir secretos ocultos y a hacer amigos por doquier.',
    },
    {
      type: 'Niña',
      name: '',
      description: 'Esta niña es una exploradora nata, siempre dispuesta a descubrir nuevos horizontes. Su imaginación desbordante la lleva a crear historias fascinantes y a encontrar belleza en los lugares más inesperados.',
    }
  ];


  constructor(
    private router: Router
  ) {
    this.character = this.characters[Math.floor(Math.random() * this.characters.length)];
  }

  ngOnInit(): void {
  }

  protected changeCharacter(): void {
    this.character = this.characters.find(character => character.type !== this.character.type) || this.character;
  }

  protected startAdventure(): void {
    // Save the character to local storage or a service if needed
    localStorage.setItem('character', JSON.stringify(this.character));
    this.router.navigate(['/map']);
  }
}
