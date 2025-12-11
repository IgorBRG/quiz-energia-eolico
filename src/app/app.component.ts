import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizService } from './services/quiz.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  quizService = inject(QuizService);
  
  // Variáveis visuais
  tempName = '';
  selectedOption: number | null = null;
  isAnswered = false;
  isCorrect = false;
  
  // Controla o erro visual do input (tremedeira)
  inputError = signal(false);

  iniciar() {
    if (this.tempName.trim()) {
      this.quizService.startQuiz(this.tempName);
      this.resetRound();
    } else {
      this.triggerError();
    }
  }

  triggerError() {
    this.inputError.set(true);
    // Remove o estado de erro depois de 1.5s
    setTimeout(() => this.inputError.set(false), 1500);
  }

  selectOption(index: number) {
    if (this.isAnswered) return; // Impede clicar duas vezes

    this.selectedOption = index;
    this.isAnswered = true;
    this.isCorrect = this.quizService.checkAnswer(index);
  }

  proxima() {
    this.quizService.nextQuestion();
    this.resetRound();
  }

  resetRound() {
    this.selectedOption = null;
    this.isAnswered = false;
    this.isCorrect = false;
  }
}