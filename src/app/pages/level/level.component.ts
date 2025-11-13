import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {MatButton, MatIconButton, MatMiniFabButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';

interface Level {
  id: string;
  name: string;
  progress: number;
  type: string;
  indication: string;
  words?: Word[];
}

interface Word {
  id: number;
  word: string;
  separateWord: string[];
  puzzle: string;
  sentence: string;
  image: string;
}

@Component({
  selector: 'app-level',
  standalone: true,
  imports: [
    MatMiniFabButton,
    MatIcon,
    MatIconButton,
    RouterLink,
    MatButton
  ],
  templateUrl: './level.component.html',
  styleUrl: './level.component.scss'
})
export class LevelComponent implements OnInit {
  private levels: Level[] = [
    // FAMILIA - Adivinanzas simplificadas para niños de 3-6 años
    {
      id: '1-1-familia',
      name: '1.1 Familia',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de quién se trata',
      words: [
        {
          id: 1,
          word: 'Mamá',
          separateWord: ['Ma', 'má'],
          puzzle: 'Te doy besos y abrazos todos los días.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/mama.jpg'
        },
        {
          id: 2,
          word: 'Papá',
          separateWord: ['Pa', 'pá'],
          puzzle: 'Juego contigo y te cargo en mis brazos.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/papa.jpg'
        },
        {
          id: 3,
          word: 'Hermano',
          separateWord: ['Her', 'ma', 'no'],
          puzzle: 'Vivo en tu casa y jugamos con coches.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/hermano.jpg'
        },
        {
          id: 4,
          word: 'Hermana',
          separateWord: ['Her', 'ma', 'na'],
          puzzle: 'Vivo en tu casa y jugamos con muñecas.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/hermana.jpg'
        },
        {
          id: 5,
          word: 'Abuela',
          separateWord: ['A', 'bue', 'la'],
          puzzle: 'Tengo el cabello blanco. Te doy muchos dulces.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/abuela.jpg'
        },
        {
          id: 6,
          word: 'Abuelo',
          separateWord: ['A', 'bue', 'lo'],
          puzzle: 'Tengo el cabello blanco. Te cuento historias.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/abuelo.jpg'
        },
        {
          id: 7,
          word: 'Tía',
          separateWord: ['Tí', 'a'],
          puzzle: 'Soy como mamá pero no vivo contigo.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/tia.jpg'
        },
        {
          id: 8,
          word: 'Tío',
          separateWord: ['Tí', 'o'],
          puzzle: 'Soy como papá pero no vivo contigo.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/tio.jpg'
        },
        {
          id: 9,
          word: 'Primo',
          separateWord: ['Pri', 'mo'],
          puzzle: 'Vivo con tu tía y jugamos con coches.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/primo.jpg'
        },
        {
          id: 10,
          word: 'Prima',
          separateWord: ['Pri', 'ma'],
          puzzle: 'Vivo con tu tía y me gusta usar vestidos.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/prima.jpg'
        },
        {
          id: 11,
          word: 'Hijo',
          separateWord: ['Hi', 'jo'],
          puzzle: 'Soy el pequeño de papá y mamá.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/hijo.jpg'
        },
        {
          id: 12,
          word: 'Hija',
          separateWord: ['Hi', 'ja'],
          puzzle: 'Soy la pequeña de papá y mamá.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/hija.jpg'
        },
        {
          id: 13,
          word: 'Nieto',
          separateWord: ['Nie', 'to'],
          puzzle: 'Soy el consentido de mi abuela.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/nieto.jpg'
        },
        {
          id: 14,
          word: 'Nieta',
          separateWord: ['Nie', 'ta'],
          puzzle: 'Soy la favorita de mi abuelo.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/nieta.jpg'
        },
        {
          id: 15,
          word: 'Sobrino',
          separateWord: ['So', 'bri', 'no'],
          puzzle: 'Mi tía me quiere mucho. Jugamos cuando me visita.<br>¿Quién soy?',
          sentence: '',
          image: '/1-1-familia/sobrino.jpg'
        }
      ]
    },

    // CUERPO HUMANO - Adivinanzas simplificadas para niños de 3-6 años
    {
      id: '1-2-cuerpo',
      name: '1.2 Cuerpo Humano',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina qué parte del cuerpo es',
      words: [
        {
          id: 1,
          word: 'Cabeza',
          separateWord: ['Ca', 'be', 'za'],
          puzzle: 'Aquí está tu pelo y tu cara.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/cabeza.jpg'
        },
        {
          id: 2,
          word: 'Brazos',
          separateWord: ['Bra', 'zos'],
          puzzle: 'Nos mueves para dar abrazos.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/brazo.jpg'
        },
        {
          id: 3,
          word: 'Piernas',
          separateWord: ['Pier', 'nas'],
          puzzle: 'Nos usas para caminar y correr.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/pierna.jpg'
        },
        {
          id: 4,
          word: 'Manos',
          separateWord: ['Ma', 'nos'],
          puzzle: 'Tenemos cinco dedos para agarrar cosas.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/mano.jpg'
        },
        {
          id: 5,
          word: 'Pies',
          separateWord: ['Pies'],
          puzzle: 'Estamos dentro de tus zapatos.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/pie.jpg'
        },
        {
          id: 6,
          word: 'Ojos',
          separateWord: ['O', 'jos'],
          puzzle: 'Miramos todo lo que está alrededor.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/ojo.jpg'
        },
        {
          id: 7,
          word: 'Nariz',
          separateWord: ['Na', 'riz'],
          puzzle: 'Huelo las flores y la rica comida.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/nariz.jpg'
        },
        {
          id: 8,
          word: 'Boca',
          separateWord: ['Bo', 'ca'],
          puzzle: 'Digo palabras y muerdo la comida.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/boca.jpg'
        },
        {
          id: 9,
          word: 'Orejas',
          separateWord: ['O', 're', 'jas'],
          puzzle: 'Escuchamos música y la voz de mamá.<br>¿Qué parte de tu cuerpo somos?',
          sentence: '',
          image: '/1-3-cuerpo/oreja.jpg'
        },
        {
          id: 10,
          word: 'Dedos',
          separateWord: ['De', 'dos'],
          puzzle: 'Somos pequeñitos y vivimos en tu mano.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/dedo.jpg'
        },
        {
          id: 11,
          word: 'Espalda',
          separateWord: ['Es', 'pal', 'da'],
          puzzle: 'No me puedes ver sin un espejo..<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/espalda.jpg'
        },
        {
          id: 12,
          word: 'Cuello',
          separateWord: ['Cue', 'llo'],
          puzzle: 'Uno tu cabeza con tu cuerpo.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/cuello.jpg'
        },
        {
          id: 13,
          word: 'Hombro',
          separateWord: ['Hom', 'bro'],
          puzzle: 'Yo cargo tu mochila de la escuela.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/hombro.jpg'
        },
        {
          id: 14,
          word: 'Rodilla',
          separateWord: ['Ro', 'di', 'lla'],
          puzzle: 'Vivo a la mitad de tu pierna y me doblo al caminar.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/rodilla.jpg'
        },
        {
          id: 15,
          word: 'Codo',
          separateWord: ['Co', 'do'],
          puzzle: 'Vivo a la mitad de tu brazo y me doblo al saludar.<br>¿Qué parte de tu cuerpo soy?',
          sentence: '',
          image: '/1-3-cuerpo/codo.jpg'
        }
      ]
    },

    // EMOCIONES - FELIZ
    {
      id: '1-3-feliz',
      name: '1.3 Feliz',
      progress: 0,
      type: 'completar-frase',
      indication: 'Repite la frase que escuchas',
      words: [
        {
          id: 1,
          word: 'Feliz',
          separateWord: ['Fe', 'liz'],
          puzzle: '',
          sentence: 'Yo estoy feliz',
          image: '/2-2-feliz/yo-feliz.jpg'
        },
        {
          id: 2,
          word: 'Feliz',
          separateWord: ['Fe', 'liz'],
          puzzle: '',
          sentence: 'Tú estás feliz',
          image: '/2-2-feliz/tu-feliz.jpg'
        }
      ]
    },

    // EMOCIONES - TRISTE
    {
      id: '1-3-triste',
      name: '1.3 Triste',
      progress: 0,
      type: 'completar-frase',
      indication: 'Repite la frase que escuchas',
      words: [
        {
          id: 1,
          word: 'Triste',
          separateWord: ['Tris', 'te'],
          puzzle: '',
          sentence: 'Yo estoy triste',
          image: '/2-2-triste/yo-triste.jpg'
        },
        {
          id: 2,
          word: 'Triste',
          separateWord: ['Tris', 'te'],
          puzzle: '',
          sentence: 'Tú estás triste',
          image: '/2-2-triste/tu-triste.jpg'
        }
      ]
    },

    // EMOCIONES - ENOJADO
    {
      id: '1-3-enojado',
      name: '1.3 Enojado',
      progress: 0,
      type: 'completar-frase',
      indication: 'Repite la frase que escuchas',
      words: [
        {
          id: 1,
          word: 'Enojado',
          separateWord: ['E', 'no', 'ja', 'do'],
          puzzle: '',
          sentence: 'Yo estoy enojado',
          image: '/2-2-enojado/yo-enojado.jpg'
        },
        {
          id: 2,
          word: 'Enojado',
          separateWord: ['E', 'no', 'ja', 'do'],
          puzzle: '',
          sentence: 'Tú estás enojado',
          image: '/2-2-enojado/tu-enojado.jpg'
        }
      ]
    },

    // EMOCIONES - ASUSTADO
    {
      id: '1-3-asustado',
      name: '1.3 Asustado',
      progress: 0,
      type: 'completar-frase',
      indication: 'Repite la frase que escuchas',
      words: [
        {
          id: 1,
          word: 'Asustado',
          separateWord: ['A', 'sus', 'ta', 'do'],
          puzzle: '',
          sentence: 'Yo estoy asustado',
          image: '/2-2-asustado/yo-asustado.jpg'
        },
        {
          id: 2,
          word: 'Asustado',
          separateWord: ['A', 'sus', 'ta', 'do'],
          puzzle: '',
          sentence: 'Tú estás asustado',
          image: '/2-2-asustado/tu-asustado.jpg'
        }
      ]
    },

    // EMOCIONES - CANSADO
    {
      id: '1-3-cansado',
      name: '1.3 Cansado',
      progress: 0,
      type: 'completar-frase',
      indication: 'Repite la frase que escuchas',
      words: [
        {
          id: 1,
          word: 'Cansado',
          separateWord: ['Can', 'sa', 'do'],
          puzzle: '',
          sentence: 'Yo estoy cansado',
          image: '/2-2-cansado/yo-cansado.jpg'
        },
        {
          id: 2,
          word: 'Cansado',
          separateWord: ['Can', 'sa', 'do'],
          puzzle: '',
          sentence: 'Tú estás cansado',
          image: '/2-2-cansado/tu-cansado.jpg'
        }
      ]
    }
  ];

  protected level: Level;
  protected currentWordIndex: number = 0;
  protected currentWord: Word | null = null;
  protected currentOptions: Word[] = [];
  protected selectedOption: Word | null = null;
  protected showCorrectFeedback: boolean = false;
  protected showErrorFeedback: boolean = false;

  protected showWord: boolean = false;
  protected isRecording: boolean = false;
  protected showPlayingText: boolean = false;
  protected showReplayButton: boolean = false;
  protected hasRecorded: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    const levelId = this.route.snapshot.paramMap.get('levelId');
    if (levelId) {
      this.level = this.levels.find(level => level.id === levelId) || {
        id: '',
        name: '',
        progress: 0,
        type: '',
        indication: ''
      };
    } else {
      this.level = {id: '', name: '', progress: 0, type: '', indication: ''};
    }
  }

  ngOnInit(): void {
    if (!this.level.id) {
      console.error('Level not found:', this.level.id);
      this.router.navigate(['/']);
    } else {
      this.filterSessionWords();
      this.loadCurrentWord();
    }
  }

  private filterSessionWords(): void {
    const sessionWords = localStorage.getItem('sessionWords');
    if (sessionWords && this.level.words) {
      const selectedWords = JSON.parse(sessionWords);
      if (this.level.type === 'completar-frase') {
        this.level.words = this.level.words.filter(word => selectedWords.includes(word.sentence));
      } else {
        this.level.words = this.level.words.filter(word => selectedWords.includes(word.word));
      }
    }
  }

  protected separateSyllables(syllables: string[]): string {
    return syllables.join(' - ');
  }

  protected selectOption(option: Word): void {
    this.selectedOption = option;
    if (this.level.type === 'puzzle') {
      if (option.id === this.currentWord?.id) {
        this.showCorrectFeedback = true;
        this.showErrorFeedback = false;
        this.showPlayingText = true;
        this.showReplayButton = false;

        setTimeout(() => {
          console.log("Ocultando texto de 'Reproduciendo...'");
          this.showPlayingText = false;
          this.showReplayButton = true;
          this.cdr.detectChanges();
        }, 5000);
      } else {
        this.showErrorFeedback = true;
        this.showCorrectFeedback = false;
      }
    }
  }

  protected nextWord(): void {
    if (this.isRecording) {
      this.stopRecording();
      return;
    }

    // Esperar 0.5 segundos antes de incrementar el índice
    setTimeout(() => {
      this.currentWordIndex++;
      this.loadCurrentWord();
      this.showWord = false;
      this.selectedOption = null;
      this.showCorrectFeedback = false;
      this.showErrorFeedback = false;
      this.hasRecorded = false;
      this.cdr.detectChanges();
    }, 500);
  }

  protected startRecording(): void {
    this.isRecording = true;
    this.hasRecorded = true;
  }

  protected stopRecording(): void {
    this.isRecording = false;
  }

  protected replayWord(): void {
    this.showPlayingText = true;
    this.showReplayButton = false;

    setTimeout(() => {
      this.showPlayingText = false;
      this.showReplayButton = true;
      this.cdr.detectChanges();
    }, 5000);
  }

  protected toggleWordVisibility(): void {
    this.showWord = !this.showWord;
    if (this.showWord) {
      this.showErrorFeedback = false;
      this.showPlayingText = true;
      this.showReplayButton = false;

      setTimeout(() => {
        this.showPlayingText = false;
        this.showReplayButton = true;
        this.cdr.detectChanges();
      }, 5000);
    }
  }

  private loadCurrentWord(): void {
    console.log('Loading word at index:', this.currentWordIndex);
    if (this.level.words) {
      console.log('Level words count:', this.level.words.length);
      this.level.progress = Math.round((this.currentWordIndex / this.level.words.length) * 100);
      console.log('Level progress:', this.level.progress);
      this.saveProgress();

      if (this.currentWordIndex < this.level.words.length) {
        console.log('Setting current word to index:', this.currentWordIndex);
        this.currentWord = this.level.words[this.currentWordIndex];

        if (this.level.type === 'puzzle') {
          this.generateOptions();
        } else if (this.level.type === 'completar-frase') {
          this.showWord = true;
        }
      } else {
        this.currentWord = null;
        console.log('Level completed!');
      }
    }
  }

  private generateOptions(): void {
    if (!this.currentWord || !this.level.words) return;

    const correctOption = this.currentWord;
    const otherWords = this.level.words.filter(word => word.id !== correctOption.id);
    const randomOption = otherWords[Math.floor(Math.random() * otherWords.length)];

    this.currentOptions = Math.random() > 0.5
      ? [correctOption, randomOption]
      : [randomOption, correctOption];
  }

  private saveProgress(): void {
    const savedProgress = JSON.parse(localStorage.getItem('levelProgress') || '{}');
    const sessionWords = localStorage.getItem('sessionWords');
    const totalWordsInLevel = sessionWords ? JSON.parse(sessionWords).length : this.level.words?.length || 0;

    savedProgress[this.level.id] = {
      progress: this.level.progress,
      completed: this.level.progress >= 100,
      totalWords: totalWordsInLevel,
      completedWords: this.currentWordIndex
    };
    localStorage.setItem('levelProgress', JSON.stringify(savedProgress));
  }
}
