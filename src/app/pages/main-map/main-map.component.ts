import {Component, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatButton, MatIconButton} from '@angular/material/button';
import {Router} from '@angular/router';

interface Scenario {
  id: number;
  icon: string;
  name: string;
  levels: Level[];
}

interface Level {
  id: string;
  name: string;
  category: string;
  words: string[];
}

@Component({
  selector: 'app-main-map',
  standalone: true,
  imports: [
    MatIcon,
    MatButton,
    MatIconButton
  ],
  templateUrl: './main-map.component.html',
  styleUrl: './main-map.component.scss'
})
export class MainMapComponent implements OnInit {
  protected scenario: Scenario | null = null;

  private scenarios: Scenario[] = [
    {
      id: 1,
      icon: 'house',
      name: 'Casa',
      levels: [
        {
          id: '1-1-familia',
          name: 'Nivel 1.1',
          category: 'Familia',
          words: ['Mamá', 'Papá', 'Hermano', 'Hermana', 'Abuela', 'Abuelo', 'Tío', 'Tía', 'Primo', 'Prima', 'Hijo', 'Hija', 'Nieto', 'Nieta', 'Sobrino']
        },
        {
          id: '2-1-comer',
          name: 'Nivel 2.1',
          category: 'Comer',
          words: ['Yo como manzana', 'Tú comes pan']
        },
        {
          id: '2-1-dormir',
          name: 'Nivel 2.1',
          category: 'Dormir',
          words: ['Yo voy a dormir', 'Tú quieres dormir']
        },
      ]
    },
    {
      id: 2,
      icon: 'school',
      name: 'Escuela',
      levels: [
        {
          id: '1-2-colores',
          name: 'Nivel 1.2',
          category: 'Colores',
          words: ['Rojo', 'Azúl', 'Verde', 'Amarillo', 'Naranja', 'Morado', 'Negro', 'Blanco', 'Rosa', 'Café', 'Gris', 'Celeste', 'Dorado', 'Plateado', 'Beige']
        },
        {
          id: '1-2-numeros',
          name: 'Nivel 1.2',
          category: 'Números',
          words: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince']
        },
      ]
    },
    {
      id: 3,
      icon: 'pets',
      name: 'Zoológico',
      levels: [
        {
          id: '1-3-animales',
          name: 'Nivel 1.3',
          category: 'Animales',
          words: ['Perro', 'Gato', 'Pez', 'Pájaro', 'Conejo', 'Ratón', 'Tortuga', 'Loro', 'Lagarto', 'Caballo', 'Toro', 'León', 'Elefante', 'Tigre', 'Mono']
        },
      ]
    },
    {
      id: 4,
      icon: 'medical_services',
      name: 'Hospital',
      levels: [
        {
          id: '1-3-cuerpo',
          name: 'Nivel 1.3',
          category: 'Cuerpo Humano',
          words: ['Cabeza', 'Brazo', 'Pierna', 'Mano', 'Pie', 'Ojo', 'Nariz', 'Boca', 'Oreja', 'Dedo', 'Espalda', 'Cuello', 'Hombro', 'Rodilla', 'Codo']
        },
      ]
    },
    {
      id: 5,
      icon: 'attractions',
      name: 'Parque',
      levels: [
        {
          id: '2-2-feliz',
          name: 'Nivel 2.2',
          category: 'Feliz',
          words: ['Yo estoy feliz', 'Tú estás feliz']
        },
      ]
    }
  ];

  constructor(
    private router: Router
  ) {
  }

  ngOnInit(): void {
  }

  protected selectScenario(scenarioId: number | null): void {
  if (scenarioId === null) {
      this.scenario = null;
      return;
    }
    this.scenario = this.scenarios.find(s => s.id === scenarioId) || null;
  }

  protected playGame(levelId: string): void {
    this.selectScenario(null);

    console.log(`Navigating to level: ${levelId}`);
    this.router.navigate(['/level', levelId]).then();
  }
}
