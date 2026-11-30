import { ChangeDetectorRef, Component } from '@angular/core';

import { Livro } from '../models/livro';
import { LivrosService } from '../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando = false;
  erro = '';

  constructor(private livrosService: LivrosService, private cdr: ChangeDetectorRef) {}

  buscarLivros(): void {
    this.carregando = true;
    this.erro = '';
    this.livrosService.getLivros().subscribe({
      next: (livros) => {
        this.livros = livros;
        this.carregando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.erro = 'Não foi possível carregar os livros. Tente novamente.';
        this.carregando = false;
        this.cdr.markForCheck();
      }
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
    this.cdr.markForCheck();
  }

  ano(releaseDate: string): string {
    return releaseDate.slice(-4);
  }
}
