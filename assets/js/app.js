// ===================================
// TASKFLOW - Gestion des tâches
// ===================================

// Récupération des éléments HTML
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");

// ==========================================
// FONCTION : Créer une tâche
// ==========================================

function createTask(title) {
    // Création de l'élément HTML de la tâche
    const li = document.createElement("li");
    // Création du texte de la tâche
    const span = document.createElement("span");
    span.textContent = title;
    // Création du bouton de statut
    const statusButton = document.createElement("button");
    statusButton.textContent = "Terminer";
    //Bouton supprimer une tâche
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    // Evènement supprimer la tâche de la liste
    deleteButton.addEventListener("click", () => {
        li.remove();
    })
    // Au départ, la tâche n'est pas terminée
    let isCompleted = false;
    // Evenement : changer le statut de la tâche
    statusButton.addEventListener("click", () => {
        isCompleted = !isCompleted;

        if(isCompleted) {
            span.classList.add('completed');
            statusButton.textContent = "Réactiver";
        } else {
            span.classList.remove("completed");
            statusButton.textContent = "Terminer";
        }
    });
    // Ajout des éléments dans la tâche
    li.appendChild(span);
    li.appendChild(statusButton);
    li.appendChild(deleteButton);
    // Ajout de la tâche dans la liste
    taskList.appendChild(li);
}

// ==========================================
// ÉVÉNEMENT : Ajouter une tâche
// ==========================================

taskForm.addEventListener("submit", (event) => {
    // Empêcher le rechargement de la page
    event.preventDefault();
    // Récupérer et nettoyer le texte saisi
    const title = taskTitle.value.trim();
    // Ne rien faire si le champ est vide
    if (title === "") {
        return;
    }
    // Créer la tâche
    createTask(title);
    // Vider le champ de saisie
    taskTitle.value = "";
    // Remettre le curseur dans le champ
    taskTitle.focus();
})