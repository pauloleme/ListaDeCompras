import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import html2pdf from 'html2pdf.js';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista {
  novoProduto = '';
  novaQuantidade = 1;

  produtos: {
    nome: string;
    quantidade: number;
    concluido: boolean;
  }[] = [];

  adicionarProduto() {
    if (!this.novoProduto.trim()) return;

    this.produtos.push({
      nome: this.novoProduto,
      quantidade: this.novaQuantidade,
      concluido: false
    });

    this.novoProduto = '';
    this.novaQuantidade = 1;
  }

  removerProduto(index: number) {
    this.produtos.splice(index, 1);
  }

  toggleProduto(produto: any) {
    produto.concluido = !produto.concluido;
  }

  limparLista() {
    this.produtos = [];
  }

exportarPDF() {
  const element = document.getElementById('lista-pdf');
  if (!element) return;

  const botoesLixeira = element.querySelectorAll('.lixeira');

  botoesLixeira.forEach(botao => {
    (botao as HTMLElement).style.display = 'none';
  });

  const options: any = {
    margin: 20,
    filename: 'lista-de-produtos.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  html2pdf()
    .from(element)
    .set(options)
    .save()
    .finally(() => {
      botoesLixeira.forEach(botao => {
        (botao as HTMLElement).style.display = 'flex';
      });
    });
}


    }
