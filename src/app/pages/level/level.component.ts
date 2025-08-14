import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {MatButton, MatIconButton, MatMiniFabButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';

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
    NgOptimizedImage,
    MatIconButton,
    RouterLink,
    MatButton
  ],
  templateUrl: './level.component.html',
  styleUrl: './level.component.scss'
})
export class LevelComponent implements OnInit {
  private levels: Level[] = [
    {
      id: '1-1-familia',
      name: '1.1 Familia',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de quién se trata la adivinanza',
      words: [
        {
          id: 1,
          word: 'Mamá',
          separateWord: ['Ma', 'má'],
          puzzle: 'Te cuido con amor cada día,<br>' +
            'te doy besos y rica comida,<br>' +
            'cuando lloras te doy cariño,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/mama.jpg'
        },
        {
          id: 2,
          word: 'Papá',
          separateWord: ['Pa', 'pá'],
          puzzle: 'Te enseño a jugar y caminar,<br>' +
            'fuerte soy para trabajar,<br>' +
            'contigo siempre voy a estar,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/papa.jpg'
        },
        {
          id: 3,
          word: 'Hermano',
          separateWord: ['Her', 'ma', 'no'],
          puzzle: 'Contigo juego todo el día,<br>' +
            'a veces peleo, a veces río,<br>' +
            'tu cuarto contigo comparto,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/hermano.jpg'
        },
        {
          id: 4,
          word: 'Hermana',
          separateWord: ['Her', 'ma', 'na'],
          puzzle: 'Con muñecas me gusta jugar,<br>' +
            'vestidos bonitos usar,<br>' +
            'dulce soy al caminar,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/hermana.jpg'
        },
        {
          id: 5,
          word: 'Abuela',
          separateWord: ['A', 'bue', 'la'],
          puzzle: 'Cabello blanco tengo ya,<br>' +
            'cuentos bonitos te contaré,<br>' +
            'con amor te abrazaré,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/abuela.jpg'
        },
        {
          id: 6,
          word: 'Abuelo',
          separateWord: ['A', 'bue', 'lo'],
          puzzle: 'Con bastón camino despacio,<br>' +
            'de historias lleno todo el espacio,<br>' +
            'sabio soy, un gran abrazo te doy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/abuelo.jpg'
        },
        {
          id: 7,
          word: 'Tía',
          separateWord: ['Tí', 'a'],
          puzzle: 'De tu mamá hermana soy,<br>' +
            'dulces ricos siempre te doy,<br>' +
            'cuando vengo, risas doy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/tia.jpg'
        },
        {
          id: 8,
          word: 'Tío',
          separateWord: ['Tí', 'o'],
          puzzle: 'De tu papá hermano soy,<br>' +
            'juegos nuevos te enseño hoy,<br>' +
            'alto y fuerte siempre estoy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/tio.jpg'
        },
        {
          id: 9,
          word: 'Primo',
          separateWord: ['Pri', 'mo'],
          puzzle: 'De tu tía hijo soy,<br>' +
            'contigo juego siempre hoy,<br>' +
            'aventuras compartimos,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/primo.jpg'
        },
        {
          id: 10,
          word: 'Prima',
          separateWord: ['Pri', 'ma'],
          puzzle: 'De tu tío hija soy,<br>' +
            'juntos jugamos siempre hoy,<br>' +
            'risas llenas te comparto,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/prima.jpg'
        },
        {
          id: 11,
          word: 'Hijo',
          separateWord: ['Hi', 'jo'],
          puzzle: 'Pequeño soy como tú,<br>' +
            'de papá y mamá nací,<br>' +
            'cuando grande yo crecí,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/hijo.jpg'
        },
        {
          id: 12,
          word: 'Hija',
          separateWord: ['Hi', 'ja'],
          puzzle: 'Pequeñita como flor,<br>' +
            'de mamá nací con amor,<br>' +
            'vestiditos de color,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/hija.jpg'
        },
        {
          id: 13,
          word: 'Nieto',
          separateWord: ['Nie', 'to'],
          puzzle: 'Del abuelo vengo yo,<br>' +
            'pequeño e inocente soy,<br>' +
            'siempre alegre juego hoy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/nieto.jpg'
        },
        {
          id: 14,
          word: 'Nieta',
          separateWord: ['Nie', 'ta'],
          puzzle: 'De la abuela soy tesoro,<br>' +
            'cabello fino como oro,<br>' +
            'dulce niña, gran decoro,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/nieta.jpg'
        },
        {
          id: 15,
          word: 'Sobrino',
          separateWord: ['So', 'bri', 'no'],
          puzzle: 'De tu tía pequeño soy,<br>' +
            'travieso como sueño hoy,<br>' +
            'juguetón y muy risueño,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-1-familia/sobrino.jpg'
        }
      ]
    },
    {
      id: '1-2-colores',
      name: '1.2 Colores',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de qué color se trata',
      words: [
        {
          id: 1,
          word: 'Rojo',
          separateWord: ['Ro', 'jo'],
          puzzle: 'Como la sangre soy brillante,<br>' +
            'como el fuego, emocionante,<br>' +
            'en la rosa soy constante,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/rojo.jpg'
        },
        {
          id: 2,
          word: 'Azul',
          separateWord: ['A', 'zul'],
          puzzle: 'Como el cielo soy hermoso,<br>' +
            'como el mar, siempre dichoso,<br>' +
            'en las flores soy precioso,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/azul.jpg'
        },
        {
          id: 3,
          word: 'Verde',
          separateWord: ['Ver', 'de'],
          puzzle: 'Como la hierba del jardín,<br>' +
            'como las hojas del jazmín,<br>' +
            'en la naturaleza sin fin,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/verde.jpg'
        },
        {
          id: 4,
          word: 'Amarillo',
          separateWord: ['A', 'ma', 'ri', 'llo'],
          puzzle: 'Como el sol soy brillante,<br>' +
            'como la flor elegante,<br>' +
            'alegría soy constante,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/amarillo.jpg'
        },
        {
          id: 5,
          word: 'Naranja',
          separateWord: ['Na', 'ran', 'ja'],
          puzzle: 'Como la fruta sabrosa,<br>' +
            'como el fuego que reposa,<br>' +
            'color alegre y gozosa,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/naranja.jpg'
        },
        {
          id: 6,
          word: 'Morado',
          separateWord: ['Mo', 'ra', 'do'],
          puzzle: 'Mezcla soy de rojo y azul,<br>' +
            'en las flores de abril,<br>' +
            'bonito tono juvenil,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/morado.jpg'
        },
        {
          id: 7,
          word: 'Negro',
          separateWord: ['Ne', 'gro'],
          puzzle: 'Como la noche soy oscuro,<br>' +
            'como el carbón, muy seguro,<br>' +
            'sin luz estoy, eso es puro,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/negro.jpg'
        },
        {
          id: 8,
          word: 'Blanco',
          separateWord: ['Blan', 'co'],
          puzzle: 'Como la nieve soy puro,<br>' +
            'como las nubes, seguro,<br>' +
            'limpio y claro, eso es duro,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/blanco.jpg'
        },
        {
          id: 9,
          word: 'Rosa',
          separateWord: ['Ro', 'sa'],
          puzzle: 'Como la flor más bonita,<br>' +
            'suave soy, pequeñita,<br>' +
            'dulce tono que se grita,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/rosa.jpg'
        },
        {
          id: 10,
          word: 'Café',
          separateWord: ['Ca', 'fé'],
          puzzle: 'Como el tronco del árbol,<br>' +
            'como la tierra del sembradío,<br>' +
            'fuerte soy, nunca frío,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/cafe.jpg'
        },
        {
          id: 11,
          word: 'Gris',
          separateWord: ['Gris'],
          puzzle: 'Como las nubes de lluvia,<br>' +
            'entre blanco y negro fluyo,<br>' +
            'color neutro, así concluyo,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/gris.jpg'
        },
        {
          id: 12,
          word: 'Celeste',
          separateWord: ['Ce', 'les', 'te'],
          puzzle: 'Como el cielo más claro,<br>' +
            'azul suave, color raro,<br>' +
            'en el agua me declaro,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/celeste.jpg'
        },
        {
          id: 13,
          word: 'Dorado',
          separateWord: ['Do', 'ra', 'do'],
          puzzle: 'Como el sol que brilla,<br>' +
            'como monedas que brillan,<br>' +
            'precioso color que destella,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/dorado.jpg'
        },
        {
          id: 14,
          word: 'Plateado',
          separateWord: ['Pla', 'tea', 'do'],
          puzzle: 'Como la luna brillante,<br>' +
            'como cucharas, elegante,<br>' +
            'metálico y reluciente,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/plateado.jpg'
        },
        {
          id: 15,
          word: 'Beige',
          separateWord: ['Bei', 'ge'],
          puzzle: 'Como la arena suave,<br>' +
            'color crema, no se acabe,<br>' +
            'neutro y cálido, se sabe,<br>' +
            '¿qué color soy?<br>',
          sentence: '',
          image: '/1-2-colores/beige.jpg'
        }
      ]
    },
    {
      id: '1-2-numeros',
      name: '1.2 Números',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de qué número se trata',
      words: [
        {
          id: 1,
          word: 'Uno',
          separateWord: ['U', 'no'],
          puzzle: 'Primero soy al contar,<br>' +
            'solo yo puedo mostrar,<br>' +
            'el primero al empezar,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/uno.jpg'
        },
        {
          id: 2,
          word: 'Dos',
          separateWord: ['Dos'],
          puzzle: 'Después del uno vengo yo,<br>' +
            'dos patitas, dos de todo,<br>' +
            'pareja soy, así nació,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/dos.jpg'
        },
        {
          id: 3,
          word: 'Tres',
          separateWord: ['Tres'],
          puzzle: 'Tres patitas, así soy yo,<br>' +
            'en la silla me encontró,<br>' +
            'después del dos aparecí,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/tres.jpg'
        },
        {
          id: 4,
          word: 'Cuatro',
          separateWord: ['Cua', 'tro'],
          puzzle: 'Cuatro patas yo tengo,<br>' +
            'en el caballo me sostengo,<br>' +
            'cuatro esquinas pertenezco,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/cuatro.jpg'
        },
        {
          id: 5,
          word: 'Cinco',
          separateWord: ['Cin', 'co'],
          puzzle: 'En una mano me encuentras,<br>' +
            'cinco dedos representas,<br>' +
            'cinco días en la cuenta,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/cinco.jpg'
        },
        {
          id: 6,
          word: 'Seis',
          separateWord: ['Seis'],
          puzzle: 'Después del cinco aparezco,<br>' +
            'seis lados del cubo tengo,<br>' +
            'seis patas tiene el insecto,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/seis.jpg'
        },
        {
          id: 7,
          word: 'Siete',
          separateWord: ['Sie', 'te'],
          puzzle: 'Días de la semana soy,<br>' +
            'siete colores del arco hoy,<br>' +
            'después del seis siempre voy,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/siete.jpg'
        },
        {
          id: 8,
          word: 'Ocho',
          separateWord: ['O', 'cho'],
          puzzle: 'Ocho patas la araña,<br>' +
            'ocho brazos del pulpo extraña,<br>' +
            'después del siete me acompaña,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/ocho.jpg'
        },
        {
          id: 9,
          word: 'Nueve',
          separateWord: ['Nue', 've'],
          puzzle: 'Después del ocho vengo yo,<br>' +
            'antes del diez aparecí,<br>' +
            'nueve globos, juntos hoy,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/nueve.jpg'
        },
        {
          id: 10,
          word: 'Diez',
          separateWord: ['Diez'],
          puzzle: 'Diez dedos en las dos manos,<br>' +
            'número redondo, hermanos,<br>' +
            'grande soy, no es extraño,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/diez.jpg'
        },
        {
          id: 11,
          word: 'Once',
          separateWord: ['On', 'ce'],
          puzzle: 'Después del diez aparezco,<br>' +
            'diez más uno pertenezco,<br>' +
            'once niños se parecen,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/once.jpg'
        },
        {
          id: 12,
          word: 'Doce',
          separateWord: ['Do', 'ce'],
          puzzle: 'Diez más dos, así soy yo,<br>' +
            'después del once aparecí,<br>' +
            'doce meses el año dio,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/doce.jpg'
        },
        {
          id: 13,
          word: 'Trece',
          separateWord: ['Tre', 'ce'],
          puzzle: 'Después del doce vengo yo,<br>' +
            'diez más tres así nació,<br>' +
            'trece gatos, se juntó,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/trece.jpg'
        },
        {
          id: 14,
          word: 'Catorce',
          separateWord: ['Ca', 'tor', 'ce'],
          puzzle: 'Dos semanas completas soy,<br>' +
            'catorce días siempre doy,<br>' +
            'después del trece siempre voy,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/catorce.jpg'
        },
        {
          id: 15,
          word: 'Quince',
          separateWord: ['Quin', 'ce'],
          puzzle: 'Diez más cinco, así soy yo,<br>' +
            'quince niños, juntos hoy,<br>' +
            'grande número llegó,<br>' +
            '¿qué número soy?<br>',
          sentence: '',
          image: '/1-3-numeros/quince.jpg'
        }
      ]
    },
    {
      id: '1-3-animales',
      name: '1.3 Animales',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de qué animal se trata',
      words: [
        {
          id: 1,
          word: 'Perro',
          separateWord: ['Pe', 'rro'],
          puzzle: 'La cola muevo cuando te veo,<br>' +
            'Ladro fuerte, "guau" deseo,<br>' +
            'Fiel amigo, así me creo,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/perro.jpg'
        },
        {
          id: 2,
          word: 'Gato',
          separateWord: ['Ga', 'to'],
          puzzle: 'Suave pelo tengo yo,<br>' +
            '"Miau" digo cuando habló,<br>' +
            'Por la noche a cazar voy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/gato.jpg'
        },
        {
          id: 3,
          word: 'Pez',
          separateWord: ['Pez'],
          puzzle: 'En el agua siempre estoy,<br>' +
            'No puedo hablar, ese soy,<br>' +
            'Con mis aletas nado hoy,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/pez.jpg'
        },
        {
          id: 4,
          word: 'Pájaro',
          separateWord: ['Pá', 'ja', 'ro'],
          puzzle: 'Alas tengo para volar,<br>' +
            'En el cielo voy a cantar,<br>' +
            'Mi nido hago para descansar,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/pajaro.jpg'
        },
        {
          id: 5,
          word: 'Conejo',
          separateWord: ['Co', 'ne', 'jo'],
          puzzle: 'Orejas largas tengo yo,<br>' +
            'Salto mucho, así nací,<br>' +
            'Zanahoria me gustó,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/conejo.jpg'
        },
        {
          id: 6,
          word: 'Ratón',
          separateWord: ['Ra', 'tón'],
          puzzle: 'Pequeñito soy, cola larga,<br>' +
            'Queso como, no me cansa,<br>' +
            'Por los huecos me escabullo,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/raton.jpg'
        },
        {
          id: 7,
          word: 'Tortuga',
          separateWord: ['Tor', 'tu', 'ga'],
          puzzle: 'Muy despacio siempre ando,<br>' +
            'Mi casa cargo andando,<br>' +
            'Verde soy, así comando,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/tortuga.jpg'
        },
        {
          id: 8,
          word: 'Loro',
          separateWord: ['Lo', 'ro'],
          puzzle: 'Colorido soy y hablo,<br>' +
            'Palabras repito, es mi trabajo,<br>' +
            'En la selva soy el sabio,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/loro.jpg'
        },
        {
          id: 9,
          word: 'Camello',
          separateWord: ['Ca', 'me', 'llo'],
          puzzle: 'Dos jorobas en la espalda,<br>' +
            'Por el desierto sin falta,<br>' +
            'Mucha agua nunca me falta,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/camello.jpg'
        },
        {
          id: 10,
          word: 'Caballo',
          separateWord: ['Ca', 'ba', 'llo'],
          puzzle: 'Corro rápido y con gracia,<br>' +
            'El jinete en mí se amasa,<br>' +
            'En el campo tengo casa,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/caballo.jpg'
        },
        {
          id: 11,
          word: 'Toro',
          separateWord: ['To', 'ro'],
          puzzle: 'Fuerte soy y muy valiente,<br>' +
            'Cuernos tengo en la frente,<br>' +
            'En el campo soy potente,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/toro.jpg'
        },
        {
          id: 12,
          word: 'León',
          separateWord: ['Le', 'ón'],
          puzzle: 'Rey de la selva me llaman,<br>' +
            'Mi melena todos aman,<br>' +
            'Fuerte rugido proclaman,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/leon.jpg'
        },
        {
          id: 13,
          word: 'Elefante',
          separateWord: ['E', 'le', 'fan', 'te'],
          puzzle: 'El más grande del lugar,<br>' +
            'Trompa larga para agarrar,<br>' +
            'Orejas grandes para enfriar,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/elefante.jpg'
        },
        {
          id: 14,
          word: 'Tigre',
          separateWord: ['Ti', 'gre'],
          puzzle: 'Rayas negras me adornan,<br>' +
            'Por la selva me transforman,<br>' +
            'Felino grande, así me forman,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/tigre.jpg'
        },
        {
          id: 15,
          word: 'Mono',
          separateWord: ['Mo', 'no'],
          puzzle: 'En los árboles me cuelgo,<br>' +
            'Plátanos como, me entrego,<br>' +
            'Con mi cola me sostengo,<br>' +
            '¿quién soy?<br>',
          sentence: '',
          image: '/1-3-animales/mono.jpg'
        }
      ]
    },
    {
      id: '1-3-cuerpo',
      name: '1.3 Cuerpo Humano',
      progress: 0,
      type: 'puzzle',
      indication: 'Adivina de qué parte del cuerpo se trata',
      words: [
        {
          id: 1,
          word: 'Cabeza',
          separateWord: ['Ca', 'be', 'za'],
          puzzle: 'Arriba estoy de tu cuerpo,<br>' +
            'pelo tengo, ojos despiertos,<br>' +
            'boca y nariz, todo cierto,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/cabeza.jpg'
        },
        {
          id: 2,
          word: 'Brazo',
          separateWord: ['Bra', 'zo'],
          puzzle: 'Contigo puedo abrazar,<br>' +
            'fuerte soy para cargar,<br>' +
            'desde el hombro voy a llegar,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/brazo.jpg'
        },
        {
          id: 3,
          word: 'Pierna',
          separateWord: ['Pier', 'na'],
          puzzle: 'Para caminar te sirvo,<br>' +
            'fuerte y larga, no me olvido,<br>' +
            'desde la cadera vengo,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/pierna.jpg'
        },
        {
          id: 4,
          word: 'Mano',
          separateWord: ['Ma', 'no'],
          puzzle: 'Cinco dedos puedes ver,<br>' +
            'para tocar y coger,<br>' +
            'al final del brazo estoy,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/mano.jpg'
        },
        {
          id: 5,
          word: 'Pie',
          separateWord: ['Pie'],
          puzzle: 'Para caminar te ayudo,<br>' +
            'en zapatos me escudo,<br>' +
            'al final de la pierna sudo,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/pie.jpg'
        },
        {
          id: 6,
          word: 'Ojo',
          separateWord: ['O', 'jo'],
          puzzle: 'Para ver siempre estoy,<br>' +
            'dos tenemos, así soy,<br>' +
            'párpados me dan convoy,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/ojo.jpg'
        },
        {
          id: 7,
          word: 'Nariz',
          separateWord: ['Na', 'riz'],
          puzzle: 'Para oler siempre sirvo,<br>' +
            'en tu cara me describo,<br>' +
            'respirar también recibo,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/nariz.jpg'
        },
        {
          id: 8,
          word: 'Boca',
          separateWord: ['Bo', 'ca'],
          puzzle: 'Para hablar me necesitas,<br>' +
            'sonreír y dar besitos,<br>' +
            'dientes tengo pequeñitos,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/boca.jpg'
        },
        {
          id: 9,
          word: 'Oreja',
          separateWord: ['O', 're', 'ja'],
          puzzle: 'Para escuchar estoy aquí,<br>' +
            'sonidos llegan hasta mí,<br>' +
            'a los lados me dividí,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/oreja.jpg'
        },
        {
          id: 10,
          word: 'Dedo',
          separateWord: ['De', 'do'],
          puzzle: 'Pequeño soy en la mano,<br>' +
            'cinco somos, muy ufanos,<br>' +
            'para señalar, hermanos,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/dedo.jpg'
        },
        {
          id: 11,
          word: 'Espalda',
          separateWord: ['Es', 'pal', 'da'],
          puzzle: 'Atrás de ti siempre estoy,<br>' +
            'no me puedes ver, así soy,<br>' +
            'tu columna yo sostengo hoy,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/espalda.jpg'
        },
        {
          id: 12,
          word: 'Cuello',
          separateWord: ['Cue', 'llo'],
          puzzle: 'La cabeza sostengo yo,<br>' +
            'entre cabeza y cuerpo estoy,<br>' +
            'largo o corto, así nació,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/cuello.jpg'
        },
        {
          id: 13,
          word: 'Hombro',
          separateWord: ['Hom', 'bro'],
          puzzle: 'Entre brazo y cuello estoy,<br>' +
            'donde las camisas van hoy,<br>' +
            'para cargar te ayudo, soy,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/hombro.jpg'
        },
        {
          id: 14,
          word: 'Rodilla',
          separateWord: ['Ro', 'di', 'lla'],
          puzzle: 'En la pierna me encontré,<br>' +
            'para doblar me doblaré,<br>' +
            'cuando camines me veré,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/rodilla.jpg'
        },
        {
          id: 15,
          word: 'Codo',
          separateWord: ['Co', 'do'],
          puzzle: 'En el brazo me doblegas,<br>' +
            'entre mano y hombro llegas,<br>' +
            'para doblar me entregas,<br>' +
            '¿qué parte de tu cuerpo soy?<br>',
          sentence: '',
          image: '/1-3-cuerpo/codo.jpg'
        }
      ]
    },
    {
      id: '2-1-comer',
      name: '2.1 Comer y Beber',
      progress: 0,
      type: 'completar-frase',
      indication: 'Completa la frase con la palabra correcta',
      words: [
        {
          id: 1,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Yo _______ manzana.',
          image: '/2-1-comer/manzana.jpg'
        },
        {
          id: 2,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Tú _______ pan.',
          image: '/2-1-comer/platano.jpg'
        }
      ]
    },
    {
      id: '2-1-dormir',
      name: '2.1 Dormir',
      progress: 0,
      type: 'completar-frase',
      indication: 'Completa la frase con la palabra correcta',
      words: [
        {
          id: 1,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Yo voy a _______.',
          image: '/2-1-dormir/cama.jpg'
        },
        {
          id: 2,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Tú quieres ______.',
          image: '/2-1-dormir/sofa.jpg'
        }
      ]
    },
    {
      id: '2-2-feliz',
      name: '2.1 Feliz',
      progress: 0,
      type: 'completar-frase',
      indication: 'Completa la frase con la palabra correcta',
      words: [
        {
          id: 1,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Yo estoy _______.',
          image: '/2-2-feliz/sonrisa.jpg'
        },
        {
          id: 2,
          word: '',
          separateWord: [],
          puzzle: '',
          sentence: 'Tú eres ______.',
          image: '/2-2-feliz/feliz.jpg'
        }
      ]
    }
  ];

  protected level: Level;
  protected currentWordIndex: number = 0;
  protected currentWord: Word | null = null;

  protected showWord: boolean = false;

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
      // Optionally redirect to a default route or show an error message
      this.router.navigate(['/']);
    } else {
      this.loadCurrentWord();
    }
  }

  protected separateSyllables(syllables: string[]): string {
    return syllables.join(' - ');
  }

  protected nextWord(): void {
    // Esperar 0.5 segundos antes de incrementar el índice
    setTimeout(() => {
      this.currentWordIndex++;
      this.loadCurrentWord();
      this.showWord = false; // Reset showWord to false after loading the next word
      this.cdr.detectChanges(); // Ensure the view updates
    }, 500);
  }

  private loadCurrentWord(): void {
    if (this.level.words) {
      console.log(`Loading level: ${this.level.id}, total words: ${this.level.words.length}`);
      console.log(`Current word index: ${this.currentWordIndex}`);
      this.level.progress = Math.round((this.currentWordIndex / this.level.words.length) * 100);
      console.log(`Level progress updated: ${this.level.progress}%`);

      if (this.level.progress >= 100) {
        console.log('Level completed!');
        // Optionally, you can navigate to a completion page or show a message
      } else {
        console.log(`Loading current word for level: ${this.level.id}, index: ${this.currentWordIndex}`);
        if (this.level.words && this.currentWordIndex < this.level.words.length) {
          console.log(`Current word: ${JSON.stringify(this.level.words[this.currentWordIndex])}`);
          this.currentWord = this.level.words[this.currentWordIndex];
        } else {
          console.warn('No more words available or index out of bounds');
          this.currentWord = null;
        }
      }
    }
  }
}
