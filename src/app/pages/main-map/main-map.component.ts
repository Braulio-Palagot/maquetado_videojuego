import {Component, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatButton, MatIconButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';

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
    MatIconButton,
    RouterLink
  ],
  templateUrl: './main-map.component.html',
  styleUrl: './main-map.component.scss'
})
export class MainMapComponent implements OnInit {
  protected scenario: Scenario | null = null;
  private selectedWords: Map<string, string[]> = new Map();
  protected selectedLevel: Level | null = null;
  protected sessionWords: string[] = [];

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
          id: '1-3-asustado',
          name: 'Nivel 1.3',
          category: 'Asustado',
          words: ['Yo estoy asustado', 'Tú estás asustado']
        }
      ]
    },
    {
      id: 3,
      icon: 'pets',
      name: 'Zoológico',
      levels: [
        {
          id: '1-3-triste',
          name: 'Nivel 1.3',
          category: 'Triste',
          words: ['Yo estoy triste', 'Tú estás triste']
        },
        {
          id: '1-3-enojado',
          name: 'Nivel 1.3',
          category: 'Enojado',
          words: ['Yo estoy enojado', 'Tú estás enojado']
        }
      ]
    },
    {
      id: 4,
      icon: 'medical_services',
      name: 'Hospital',
      levels: [
        {
          id: '1-2-cuerpo',
          name: 'Nivel 1.2',
          category: 'Cuerpo Humano',
          words: ['Cabeza', 'Brazo', 'Pierna', 'Mano', 'Pie', 'Ojo', 'Nariz', 'Boca', 'Oreja', 'Dedo', 'Espalda', 'Cuello', 'Hombro', 'Rodilla', 'Codo']
        }
      ]
    },
    {
      id: 5,
      icon: 'attractions',
      name: 'Parque',
      levels: [
        {
          id: '1-3-feliz',
          name: 'Nivel 1.3',
          category: 'Feliz',
          words: ['Yo estoy feliz', 'Tú estás feliz']
        },
        {
          id: '1-3-cansado',
          name: 'Nivel 1.3',
          category: 'Cansado',
          words: ['Yo estoy cansado', 'Tú estás cansado']
        }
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
      this.selectedWords.clear();
      return;
    }
    this.scenario = this.scenarios.find(s => s.id === scenarioId) || null;
    this.selectedWords.clear();
  }

  protected showWordSelection(level: Level): void {
    this.selectedLevel = level;
    this.sessionWords = [];
  }

  protected closeWordSelection(): void {
    this.selectedLevel = null;
    this.sessionWords = [];
  }

  protected toggleWordForSession(word: string): void {
    const index = this.sessionWords.indexOf(word);
    if (index > -1) {
      this.sessionWords.splice(index, 1);
    } else {
      this.sessionWords.push(word);
    }
  }

  protected isWordSelectedForSession(word: string): boolean {
    return this.sessionWords.includes(word);
  }

  protected startGameWithSelectedWords(): void {
    if (this.selectedLevel && this.sessionWords.length > 0) {
      const levelId = this.selectedLevel.id;
      localStorage.setItem('sessionWords', JSON.stringify(this.sessionWords));
      this.closeWordSelection();
      this.selectScenario(null);
      this.router.navigate(['/level', levelId]).then();
    }
  }

  protected toggleWord(levelId: string, word: string): void {
    if (!this.selectedWords.has(levelId)) {
      this.selectedWords.set(levelId, []);
    }
    
    const words = this.selectedWords.get(levelId)!;
    const index = words.indexOf(word);
    
    if (index > -1) {
      words.splice(index, 1);
    } else {
      words.push(word);
    }
  }

  protected isWordSelected(levelId: string, word: string): boolean {
    return this.selectedWords.get(levelId)?.includes(word) || false;
  }

  protected hasSelectedWords(): boolean {
    for (const words of this.selectedWords.values()) {
      if (words.length > 0) {
        return true;
      }
    }
    return false;
  }

  protected startSession(): void {
    // Store selected words in localStorage for the level component
    const sessionData = Object.fromEntries(this.selectedWords);
    localStorage.setItem('sessionWords', JSON.stringify(sessionData));
    
    // Find the first level with selected words
    for (const [levelId, words] of this.selectedWords.entries()) {
      if (words.length > 0) {
        this.selectScenario(null);
        this.router.navigate(['/level', levelId]).then();
        break;
      }
    }
  }
}
