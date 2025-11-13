import {Component, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {RouterLink} from '@angular/router';
import {MatTabsModule} from '@angular/material/tabs';
import {MatBadgeModule} from '@angular/material/badge';

interface LevelProgress {
  id: string;
  name: string;
  category: string;
  scenario: string;
  progress: number;
  completed: boolean;
  words?: string[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlocked: boolean;
  requirement: string;
}

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [
    MatIcon,
    MatIconButton,
    RouterLink,
    MatTabsModule,
    MatBadgeModule
  ],
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss'
})
export class ProgressComponent implements OnInit {
  protected levels: LevelProgress[] = [
    {
      id: '1-1-familia',
      name: 'Nivel 1.1',
      category: 'Familia',
      scenario: 'Casa',
      progress: 0,
      completed: false,
      words: ['Mamá', 'Papá', 'Hermano', 'Hermana', 'Abuela', 'Abuelo', 'Tío', 'Tía', 'Primo', 'Prima', 'Hijo', 'Hija', 'Nieto', 'Nieta', 'Sobrino']
    },
    {
      id: '1-2-cuerpo',
      name: 'Nivel 1.2',
      category: 'Cuerpo Humano',
      scenario: 'Hospital',
      progress: 0,
      completed: false,
      words: ['Cabeza', 'Brazo', 'Pierna', 'Mano', 'Pie', 'Ojo', 'Nariz', 'Boca', 'Oreja', 'Dedo', 'Espalda', 'Cuello', 'Hombro', 'Rodilla', 'Codo']
    },
    {
      id: '1-3-asustado',
      name: 'Nivel 1.3',
      category: 'Asustado',
      scenario: 'Casa',
      progress: 0,
      completed: false,
      words: ['Yo estoy asustado', 'Tú estás asustado']
    },
    {
      id: '1-3-triste',
      name: 'Nivel 1.3',
      category: 'Triste',
      scenario: 'Zoológico',
      progress: 0,
      completed: false,
      words: ['Yo estoy triste', 'Tú estás triste']
    },
    {
      id: '1-3-enojado',
      name: 'Nivel 1.3',
      category: 'Enojado',
      scenario: 'Zoológico',
      progress: 0,
      completed: false,
      words: ['Yo estoy enojado', 'Tú estás enojado']
    },
    {
      id: '1-3-feliz',
      name: 'Nivel 1.3',
      category: 'Feliz',
      scenario: 'Parque',
      progress: 0,
      completed: false,
      words: ['Yo estoy feliz', 'Tú estás feliz']
    },
    {
      id: '1-3-cansado',
      name: 'Nivel 1.3',
      category: 'Cansado',
      scenario: 'Parque',
      progress: 0,
      completed: false,
      words: ['Yo estoy cansado', 'Tú estás cansado']
    }
  ];

  protected achievements: Achievement[] = [
    {
      id: 'familia-master',
      title: 'Experto en Familia',
      description: 'Completa el nivel de Familia',
      icon: 'family_restroom',
      category: 'Familia',
      unlocked: false,
      requirement: '1-1-familia'
    },
    {
      id: 'body-master',
      title: 'Conocedor del Cuerpo',
      description: 'Completa el nivel de Cuerpo Humano',
      icon: 'accessibility',
      category: 'Cuerpo',
      unlocked: false,
      requirement: '1-2-cuerpo'
    },
    {
      id: 'casa-explorer',
      title: 'Explorador de Casa',
      description: 'Completa todos los niveles de Casa',
      icon: 'house',
      category: 'Casa',
      unlocked: false,
      requirement: 'casa-complete'
    },
    {
      id: 'zoo-graduate',
      title: 'Graduado de Zoológico',
      description: 'Completa todos los niveles de Zoológico',
      icon: 'pets',
      category: 'Zoológico',
      unlocked: false,
      requirement: 'zoologico-complete'
    },
    {
      id: 'park-master',
      title: 'Maestro del Parque',
      description: 'Completa todos los niveles de Parque',
      icon: 'attractions',
      category: 'Parque',
      unlocked: false,
      requirement: 'parque-complete'
    },
    {
      id: 'first-steps',
      title: 'Primeros Pasos',
      description: 'Juega tu primer nivel',
      icon: 'star',
      category: 'General',
      unlocked: false,
      requirement: 'first-level'
    },
    {
      id: 'completionist',
      title: 'Completista',
      description: 'Completa todos los niveles',
      icon: 'emoji_events',
      category: 'General',
      unlocked: false,
      requirement: 'all-complete'
    }
  ];

  ngOnInit(): void {
    this.loadProgress();
    this.updateAchievements();
  }

  private loadProgress(): void {
    const savedProgress = localStorage.getItem('levelProgress');
    if (savedProgress) {
      const progressData = JSON.parse(savedProgress);
      this.levels.forEach(level => {
        const saved = progressData[level.id];
        if (saved) {
          const totalWords = level.words?.length || 0;
          const sessionWords = saved.totalWords || 0;
          const completedWords = saved.completedWords || 0;

          if (sessionWords > 0) {
            level.progress = Math.round((sessionWords / totalWords) * (completedWords / sessionWords) * 100);
          } else {
            level.progress = 0;
          }
          level.completed = saved.completed || false;
        } else {
          level.progress = 0;
          level.completed = false;
        }
      });
    } else {
      this.levels.forEach(level => {
        level.progress = 0;
        level.completed = false;
      });
    }
  }

  protected getOverallProgress(): number {
    const totalLevels = this.levels.length;
    const completedLevels = this.levels.filter(l => l.completed).length;
    return Math.round((completedLevels / totalLevels) * 100);
  }

  protected getScenarioIcon(scenario: string): string {
    const icons: { [key: string]: string } = {
      'Casa': 'house',
      'Escuela': 'school',
      'Zoológico': 'pets',
      'Hospital': 'medical_services',
      'Parque': 'attractions'
    };
    return icons[scenario] || 'circle';
  }

  private updateAchievements(): void {
    const completedLevels = this.levels.filter(l => l.progress >= 100);
    const playedLevels = this.levels.filter(l => l.progress > 0);

    // Individual level achievements
    this.achievements.forEach(achievement => {
      if (achievement.requirement.includes('-')) {
        const level = this.levels.find(l => l.id === achievement.requirement);
        achievement.unlocked = (level?.progress || 0) >= 100;
      }
    });

    // Special achievements
    const firstLevel = this.achievements.find(a => a.id === 'first-steps');
    if (firstLevel) firstLevel.unlocked = playedLevels.length > 0;

    const casaLevels = this.levels.filter(l => l.scenario === 'Casa');
    const casaComplete = this.achievements.find(a => a.id === 'casa-explorer');
    if (casaComplete) casaComplete.unlocked = casaLevels.every(l => l.progress >= 100);

    const zoologicoLevels = this.levels.filter(l => l.scenario === 'Zoológico');
    const zoologicoComplete = this.achievements.find(a => a.id === 'zoo-graduate');
    if (zoologicoComplete) zoologicoComplete.unlocked = zoologicoLevels.every(l => l.progress >= 100);

    const parqueLevels = this.levels.filter(l => l.scenario === 'Parque');
    const parqueComplete = this.achievements.find(a => a.id === 'park-master');
    if (parqueComplete) parqueComplete.unlocked = parqueLevels.every(l => l.progress >= 100);

    const allComplete = this.achievements.find(a => a.id === 'completionist');
    if (allComplete) allComplete.unlocked = this.levels.every(l => l.progress >= 100);
  }

  protected getUnlockedAchievements(): number {
    return this.achievements.filter(a => a.unlocked).length;
  }
}
