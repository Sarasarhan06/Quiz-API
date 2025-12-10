// DOM : js peut accéder aux élement HTML 
const questions = document.getElementById('question'); 
const choices = document.getElementById('choices'); 
const boutton = document.getElementById('next-btn'); 
const current = document.getElementById('current'); 

// variables 
let listequestions = []; // tableau vide pour stoker les questions 
let suivicurrent = 0; // suivi de la qst actuelle 
let score = 0 ; // initialiser le score a 0

// fonction pour mélanger les choix
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// récupérer les questions de l'api 
async function afficherAPI() {
    const reponse = await fetch('https://opentdb.com/api.php?amount=4&category=18&type=multiple'); 
    const data = await reponse.json();// convertir les données en json
    const { results } = data; // extraire le tableau de qsts

    // parcourir chaque qst du tableau et donner le resultat
    results.forEach(element => {
        const texteQuestion = element.question;
        // shuffle : mélange les choix des réponse 
        const choixMelange = shuffle([element.correct_answer, ...element.incorrect_answers]);
    
        // créer un objet pour chaque qst 
        const questionPourQuiz = {
            question: texteQuestion,
            choices: choixMelange,
            correct: element.correct_answer
        };
        listequestions.push(questionPourQuiz);
    });
    afficherQuestions(); // afficher la premiere qst
}

function afficherQuestions(){
    choices.innerHTML = '';  // vider les questions précédentes

    // afficher la question actuelle 
    const questionActuelle = listequestions[suivicurrent]; 
    questions.innerHTML = questionActuelle.question; 
    current.textContent = suivicurrent + 1; 

    // parcourir les choix de la qst actuelle
    questionActuelle.choices.forEach(choice=> {
        const choiceElement = document.createElement('li'); //créer un élement li pour chaque choix 
        choiceElement.innerHTML = choice; // met les choix dans li 
        choiceElement.classList.add('choice'); // récupere le css de choices
        choices.appendChild(choiceElement); // ajt les li dans ul 

        // ajt un element pour quand on clique sur un choix 
        choiceElement.addEventListener('click', () => {
            verifierReponse(choice, questionActuelle.correct); // verifier la reponse 
        });

    })
}

function verifierReponse(choixSelect, reponseCorrecte){
    const allChoices = document.querySelectorAll('.choice'); // récupére les li dans le css choice

    // désactiver les clics sur tous les choix après une sélection
    allChoices.forEach(choice => {
        choice.style.pointerEvents = 'none'; // désactiver les clics
    });

    // Vérifier si la réponse est correcte
    if (choixSelect === reponseCorrecte) {
        score++; 
    }
    allChoices.forEach(choice => {
        if (choice.textContent === reponseCorrecte) { 
            choice.classList.add('correct');// lien avec le css correct
        }
    });

    // Colorer la mauvaise réponse choisie
    allChoices.forEach(choice => {
        if (choice.textContent === choixSelect && choixSelect !== reponseCorrecte) {
            choice.classList.add('incorrect');
        }
    });

    // afficher le bouton suivant
    boutton.style.display = "block";
}

// afficher la prochaine question 
boutton.addEventListener("click", () => {
    suivicurrent++; // passer à la question suivante
    boutton.style.display = "none"; // cacher à nouveau le bouton

    if (suivicurrent >= listequestions.length) 
        return afficherScoreFinal();
    afficherQuestions();
});
function afficherScoreFinal() {
    questions.innerHTML = 'Quiz terminé !'
    choices.innerHTML = ` Votre score : ${score} / ${listequestions.length}`;
}

afficherAPI(); 