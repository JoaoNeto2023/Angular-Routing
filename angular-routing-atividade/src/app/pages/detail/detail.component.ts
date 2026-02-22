import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-detail',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './detail.component.html',
    styleUrls: ['./detail.component.css']
})
export class DetailComponent {
    id!: number;

    constructor(private route: ActivatedRoute, private router: Router) {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
    }

    voltar() {
        this.router.navigate(['/']);
    }
}