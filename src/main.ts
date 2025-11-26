import Alpine from 'alpinejs'

(window as any).Alpine = Alpine
 
Alpine.start()

type question = {
    id: string;
    question: string;
    answer: string;
    categoryId: string;
    category: string;
    difficulty: string;
    badAnswers: Array<string>;
}

const question:question[] = [
    {
        "id": "cmck8wdv60070hzrodto1qmsr",
        "question": "Comment s'appellent les employés minuscules de Willy Wonka ?",
        "answer": "Oompa Loompa",
        "categoryId": "cmck8wdgi0003hzroikw9krfe",
        "category": "tv_cinema",
        "difficulty": "facile",
        "badAnswers": [
            "Goonies",
            "Minimoys",
            "Ula oups"
        ]
    },
    {
        "id": "cmck8wdut002ahzrodcnu2otd",
        "question": "En quelle année a été projeté le premier film ?",
        "answer": "1895",
        "categoryId": "cmck8wdgi0003hzroikw9krfe",
        "category": "tv_cinema",
        "difficulty": "facile",
        "badAnswers": [
            "1924",
            "1912",
            "1904"
        ]
    },
    {
        "id": "cmck8wdus0012hzroiuib02zb",
        "question": "Dans quelle série a joué l'acteur Jim Parsons ?",
        "answer": "The Big Bang Theory",
        "categoryId": "cmck8wdgi0003hzroikw9krfe",
        "category": "tv_cinema",
        "difficulty": "facile",
        "badAnswers": [
            "How I met your mother",
            "Game of Thrones",
            "La petite maison dans la prairie"
        ]
    },
    {
        "id": "cmck8wdus0013hzroulcqgayv",
        "question": "Qui animait le jeu télévisé le Bigdil ?",
        "answer": "Vincent Lagaf'",
        "categoryId": "cmck8wdgi0003hzroikw9krfe",
        "category": "tv_cinema",
        "difficulty": "facile",
        "badAnswers": [
            "Philippe Risoli",
            "Laurence Boccolini",
            "Nagui"
        ]
    },
    {
        "id": "cmck8wdv7007khzroqkpjtogv",
        "question": "qui a réalisé le film Avatar ?",
        "answer": "James Cameron",
        "categoryId": "cmck8wdgi0003hzroikw9krfe",
        "category": "tv_cinema",
        "difficulty": "facile",
        "badAnswers": [
            "Bob Marley",
            "jean Dujardin",
            "Samuel Etienne"
        ]}
]

// Index de la question actuelle et score
let currentIndex = 0;
let score = 0;

// Sélectionnez l'élément où les questions seront affichées
const cardBody = document.querySelector('.card-body') as HTMLElement;

// Fonction pour afficher une question
function displayQuestion(index: number) {
    const currentQuestion = question[index];

    // Générer dynamiquement le HTML pour la question et les réponses
    const questionHTML = `
    <h2 class="card-title">${currentQuestion.question}</h2>
    <form id="question-form">
      ${[currentQuestion.answer, ...currentQuestion.badAnswers]
        .sort(() => Math.random() - 0.5) // Mélanger les réponses
        .map(
            (answer, i) => `
          <div class="flex items-center gap-2">
            <input id="radio-${i}" type="radio" name="radio" class="radio-sm" value="${answer}" />
            <label for="radio-${i}">${answer}</label>
          </div>
        `
        )
        .join('')}
    </form>
    <div class="card-actions">
      <button class="btn btn-primary btn-xs" id="validate-btn">Valider</button>
      <button class="btn btn-secondary btn-xs" id="next-btn" disabled>Suivant</button>
    </div>
  `;

    // Injecter le HTML dans le DOM
    cardBody.innerHTML = questionHTML;

    // Ajouter un événement pour le bouton "Valider"
    const validateBtn = document.getElementById('validate-btn') as HTMLButtonElement;
    validateBtn.addEventListener('click', (e) => {
        e.preventDefault();
        validateAnswer(currentQuestion);
    });

    // Ajouter un événement pour le bouton "Suivant"
    const nextBtn = document.getElementById('next-btn') as HTMLButtonElement;
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentIndex < question.length - 1) {
            currentIndex++;
            displayQuestion(currentIndex);
        } else {
            cardBody.innerHTML = `<h2 class="text-center text-green-500">Quiz terminé ! Votre score : ${score}/${question.length}</h2>`;
        }
    });
}

// Fonction pour valider la réponse
function validateAnswer(currentQuestion: question) {
    const form = document.getElementById('question-form') as HTMLFormElement;
    const selectedInput = form.querySelector('input[name="radio"]:checked') as HTMLInputElement;

    if (!selectedInput) {
        alert("Veuillez sélectionner une réponse !");
        return;
    }

    const selectedAnswer = selectedInput.value;
    const isCorrect = selectedAnswer === currentQuestion.answer;

    // Colorer la réponse sélectionnée
    const label = form.querySelector(`label[for="${selectedInput.id}"]`) as HTMLLabelElement;
    label.classList.add(isCorrect ? 'text-green-500' : 'text-red-500');

    // Mettre à jour le score si correct
    if (isCorrect) {
        score++;
    }

    // Désactiver le bouton "Valider" et activer "Suivant"
    const validateBtn = document.getElementById('validate-btn') as HTMLButtonElement;
    const nextBtn = document.getElementById('next-btn') as HTMLButtonElement;
    validateBtn.disabled = true;
    nextBtn.disabled = false;
}

// Afficher la première question au chargement
displayQuestion(currentIndex);



document.addEventListener('DOMContentLoaded', () => {
    // Sélectionnez le bouton "Rejouer"
    const restartBtn = document.getElementById('restart-btn') as HTMLButtonElement;

    // Vérifiez que le bouton existe avant d'ajouter l'événement
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            currentIndex = 0;
            score = 0;
            displayQuestion(currentIndex);
        });
    } else {
        console.error("Le bouton 'Rejouer' n'a pas été trouvé dans le DOM.");
    }
});