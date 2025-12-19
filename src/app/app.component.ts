import { Component } from '@angular/core';
import { IBikes } from './component/module/consts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  bikes1: IBikes[] = [
    { id: 1, title: 'Bike 1', content: 'Detailed description of Bike 1 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=1' },
    { id: 2, title: 'Bike 2', content: 'Detailed description of Bike 2 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=2' },
    { id: 3, title: 'Bike 3', content: 'Detailed description of Bike 3 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=3' },
    { id: 4, title: 'Bike 4', content: 'Detailed description of Bike 4 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=4' },
    { id: 5, title: 'Bike 5', content: 'Detailed description of Bike 5 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=5' },
    { id: 6, title: 'Bike 6', content: 'Detailed description of Bike 6 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=6' },
    { id: 7, title: 'Bike 7', content: 'Detailed description of Bike 7 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=7' },
    { id: 8, title: 'Bike 8', content: 'Detailed description of Bike 8 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=8' },
    { id: 9, title: 'Bike 9', content: 'Detailed description of Bike 9 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=9' },
    { id: 10, title: 'Bike 10', content: 'Detailed description of Bike 10 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=10' },

    { id: 11, title: 'Bike 11', content: 'Detailed description of Bike 11 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=11' },
    { id: 12, title: 'Bike 12', content: 'Detailed description of Bike 12 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=12' },
    { id: 13, title: 'Bike 13', content: 'Detailed description of Bike 13 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=13' },
    { id: 14, title: 'Bike 14', content: 'Detailed description of Bike 14 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=14' },
    { id: 15, title: 'Bike 15', content: 'Detailed description of Bike 15 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=15' },
    { id: 16, title: 'Bike 16', content: 'Detailed description of Bike 16 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=16' },
    { id: 17, title: 'Bike 17', content: 'Detailed description of Bike 17 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=17' },
    { id: 18, title: 'Bike 18', content: 'Detailed description of Bike 18 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=18' },
    { id: 19, title: 'Bike 19', content: 'Detailed description of Bike 19 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=19' },
    { id: 20, title: 'Bike 20', content: 'Detailed description of Bike 20 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=20' },

    { id: 21, title: 'Bike 21', content: 'Detailed description of Bike 21 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=21' },
    { id: 22, title: 'Bike 22', content: 'Detailed description of Bike 22 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=22' },
    { id: 23, title: 'Bike 23', content: 'Detailed description of Bike 23 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=23' },
    { id: 24, title: 'Bike 24', content: 'Detailed description of Bike 24 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=24' },
    { id: 25, title: 'Bike 25', content: 'Detailed description of Bike 25 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=25' },
    { id: 26, title: 'Bike 26', content: 'Detailed description of Bike 26 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=26' },
    { id: 27, title: 'Bike 27', content: 'Detailed description of Bike 27 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=27' },
    { id: 28, title: 'Bike 28', content: 'Detailed description of Bike 28 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=28' },
    { id: 29, title: 'Bike 29', content: 'Detailed description of Bike 29 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=29' },
    { id: 30, title: 'Bike 30', content: 'Detailed description of Bike 30 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=30' },

    { id: 31, title: 'Bike 31', content: 'Detailed description of Bike 31 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=31' },
    { id: 32, title: 'Bike 32', content: 'Detailed description of Bike 32 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=32' },
    { id: 33, title: 'Bike 33', content: 'Detailed description of Bike 33 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=33' },
    { id: 34, title: 'Bike 34', content: 'Detailed description of Bike 34 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=34' },
    { id: 35, title: 'Bike 35', content: 'Detailed description of Bike 35 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=35' },
    { id: 36, title: 'Bike 36', content: 'Detailed description of Bike 36 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=36' },
    { id: 37, title: 'Bike 37', content: 'Detailed description of Bike 37 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=37' },
    { id: 38, title: 'Bike 38', content: 'Detailed description of Bike 38 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=38' },
    { id: 39, title: 'Bike 39', content: 'Detailed description of Bike 39 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=39' },
    { id: 40, title: 'Bike 40', content: 'Detailed description of Bike 40 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=40' },

    { id: 41, title: 'Bike 41', content: 'Detailed description of Bike 41 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=41' },
    { id: 42, title: 'Bike 42', content: 'Detailed description of Bike 42 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=42' },
    { id: 43, title: 'Bike 43', content: 'Detailed description of Bike 43 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=43' },
    { id: 44, title: 'Bike 44', content: 'Detailed description of Bike 44 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=44' },
    { id: 45, title: 'Bike 45', content: 'Detailed description of Bike 45 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=45' },
    { id: 46, title: 'Bike 46', content: 'Detailed description of Bike 46 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=46' },
    { id: 47, title: 'Bike 47', content: 'Detailed description of Bike 47 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=47' },
    { id: 48, title: 'Bike 48', content: 'Detailed description of Bike 48 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=48' },
    { id: 49, title: 'Bike 49', content: 'Detailed description of Bike 49 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=49' },
    { id: 50, title: 'Bike 50', content: 'Detailed description of Bike 50 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=50' },

    { id: 51, title: 'Bike 51', content: 'Detailed description of Bike 51 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=51' },
    { id: 52, title: 'Bike 52', content: 'Detailed description of Bike 52 with performance and design highlights.', image: 'https://picsum.photos/300/200?random=52' }
  ];
}
