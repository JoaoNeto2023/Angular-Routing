import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ExclamacionPipe } from '../../pipes/exclamacion-pipe';

@Component({
    selector: 'app-list',
    standalone: true,
    imports: [CommonModule, RouterModule, ExclamacionPipe],
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.css']
})
export class ListComponent {
    items = [
        { id: 1, name: 'Produto A', price: 100 },
        { id: 2, name: 'Produto B', price: 200 },
        { id: 3, name: 'Produto C', price: 300 }
    ];
}