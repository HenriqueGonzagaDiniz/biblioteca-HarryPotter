import { Component } from '@angular/core';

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

  constructor(private livrosService: LivrosService) {}

  buscarLivros(): void {
    this.carregando = true;
    this.erro = '';
    this.livrosService.getLivros().subscribe({
      next: (livros) => {
        this.livros = livros;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar os livros. Tente novamente.';
        this.carregando = false;
      }
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  ano(releaseDate: string): string {
    return releaseDate.slice(-4);
  }
}
