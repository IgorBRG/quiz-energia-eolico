import { Injectable, signal } from '@angular/core';
import { db } from '../firebase-config';
// IMPORTANTE: Trocamos 'addDoc' e 'collection' por 'doc' e 'setDoc' para criar IDs personalizados
import { doc, setDoc } from 'firebase/firestore';

export interface Question {
  question: string;
  options: string[];
  correctIndex: number;
}

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  // Lista de Perguntas
  questions: Question[] = [
    {
      question: '1. O que é uma fonte de energia renovável?',
      options: [
        'Uma fonte que existe em quantidade limitada e acaba rápido',
        'Uma fonte que pode se regenerar em escala de tempo humana',
        'Uma fonte que só existe em países ricos',
        'Uma fonte que sempre polui o meio ambiente'
      ],
      correctIndex: 1
    },
    {
      question: '2. A energia eólica é gerada a partir de:',
      options: [
        'Luz do Sol',
        'Movimento da água dos rios',
        'Movimento do vento',
        'Queima de carvão mineral'
      ],
      correctIndex: 2
    },
    {
      question: '3. O componente principal que transforma a energia do vento em elétrica na turbina é:',
      options: [
        'A hélice',
        'O gerador/motor',
        'Carvão',
        'A torre de sustentação'
      ],
      correctIndex: 1
    },
    {
      question: '4. Um benefício ambiental da energia eólica é:',
      options: [
        'Alta emissão de gases de efeito estufa',
        'Baixa emissão de poluentes durante a geração',
        'Uso intenso de combustíveis fósseis',
        'Grande produção de lixo tóxico'
      ],
      correctIndex: 1
    },
    {
      question: '5. O vento é causado principalmente por:',
      options: [
        'Diferenças de temperatura e pressão na atmosfera',
        'Ondas do mar',
        'Explosões vulcânicas',
        'Raios e trovões'
      ],
      correctIndex: 0
    },
    {
      question: '6. Quando a turbina eólica gira, o movimento das pás é convertido em qual tipo de energia?',
      options: [
        'Movimento circular contínuo',
        'Energia térmica',
        'Energia elétrica',
        'Luz visível'
      ],
      correctIndex: 2
    },
    {
      question: '7. Por que dizemos que a energia eólica é sustentável?',
      options: [
        'Porque o vento é gratuito e não se esgota',
        'Porque exige muita queima de combustível',
        'Porque gera muito lixo eletrônico',
        'Porque funciona apenas à noite'
      ],
      correctIndex: 0
    },
    {
      question: '8. Um possível impacto negativo de parques eólicos que deve ser planejado é:',
      options: [
        'Ruído e impacto visual na paisagem',
        'Aumento de emissão de CO₂',
        'Contaminação da água potável',
        'Derretimento de geleiras'
      ],
      correctIndex: 0
    },
    {
      question: '9. Em um gerador eólico, a função das hélices é:',
      options: [
        'Converter energia elétrica em luz',
        'Transformar energia mecânica em calor',
        'Captar a energia do vento e girar o eixo',
        'Armazenar energia para uso posterior'
      ],
      correctIndex: 2
    },
    {
      question: '10. Para tornar o planeta mais sustentável, uma atitude importante é:',
      options: [
        'Aumentar o uso de combustíveis fósseis',
        'Reduzir o consumo de energia e buscar fontes renováveis',
        'Manter todas as luzes acesas o tempo todo',
        'Desperdiçar água sem preocupação'
      ],
      correctIndex: 1
    }
  ];

  // Estados do App (Signals)
  currentStep = signal<'start' | 'quiz' | 'result'>('start');
  currentQuestionIndex = signal(0);
  score = signal(0);
  studentName = signal('');

  constructor() { }

  startQuiz(name: string) {
    this.studentName.set(name);
    this.currentStep.set('quiz');
    this.score.set(0);
    this.currentQuestionIndex.set(0);
  }

  // Verifica a resposta e soma ponto (retorna true/false para o UI pintar de verde/vermelho)
  checkAnswer(optionIndex: number): boolean {
    const currentQ = this.questions[this.currentQuestionIndex()];
    const isCorrect = optionIndex === currentQ.correctIndex;
    
    if (isCorrect) {
      this.score.update(val => val + 1);
    }
    return isCorrect;
  }

  // Avança para a próxima ou finaliza
  nextQuestion() {
    if (this.currentQuestionIndex() < this.questions.length - 1) {
      this.currentQuestionIndex.update(val => val + 1);
    } else {
      this.finishQuiz();
    }
  }

  // Finaliza e Salva no Firebase
  async finishQuiz() {
    this.currentStep.set('result');
    
    // 1. Lógica para definir o nível do aluno (Rótulo)
    let desempenho = 'Participação';
    if (this.score() >= 9) {
      desempenho = 'EXCELENTE 🌟'; // Para alunos nota 9 ou 10
    } else if (this.score() >= 7) {
      desempenho = 'Bom';
    }

    // 2. Cria um ID legível: "Nome - Hora" (Ex: Maria - 10:30:15)
    // Isso evita IDs estranhos como 'j5eWz...' e ajuda a achar o aluno na lista
    const horaAtual = new Date().toLocaleTimeString('pt-BR');
    const idPersonalizado = `${this.studentName()} - ${horaAtual}`;

    try {
      // 3. Usa setDoc para salvar com o ID que criamos acima
      await setDoc(doc(db, 'resultados_oficina', idPersonalizado), {
        nome: this.studentName(),
        pontuacao: this.score(),
        data: new Date().toISOString(),
        turma: 'Oficina Dezembro',
        nivel: desempenho // Campo extra para você filtrar depois
      });
      console.log('Resultado salvo com sucesso!');
    } catch (e) {
      console.error('Erro ao salvar:', e);
    }
  }
}