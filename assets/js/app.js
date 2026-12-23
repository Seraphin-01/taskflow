// ===================================
// TASKFLOW - Gestion des tâches
// ===================================

// Récupération des éléments HTML
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");

// ==========================================
// SAUVEGARDE : Enregistrer les tâches
// ==========================================

function saveTasks() {
    // Récuperer toutes les tâches présentes dans la liste
    const tasks = [...taskList.querySelectorAll("li")].map((li) => {
        // Récupérer le titre de la tâche
        const title = li.querySelector("span").textContent
        // Vérifier si la tâche est terminée
        const completed = li.querySelector("span").classList.contains("completed");
        // Construire un objet représentant la tâche
        return {
            title: title,
            completed: completed
        };
    });
    // Transformer les données JavaScript en JSON
    const tasksJSON = JSON.stringify(tasks);
    // Enregistrer les données dans le navigateur
    localStorage.setItem("taskflow-tasks",tasksJSON);
}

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
    // Bouton supprimer une tâche
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    // Bouton modifier une tâche
    const editButton = document.createElement("button");
    editButton.textContent = "Modifier";

    editButton.addEventListener("click", () => {
        // Créer un champ contenant le titre actuel
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = span.textContent;
        // Créer le bouton Enregistrer
        const saveButton = document.createElement("button");
        saveButton.textContent = "Enregistrer";
        // Créer le bouton Annuler
        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Annuler";
        // Masquer temporairement le titre et les boutons d'action
        span.hidden = true;
        statusButton.hidden = true;
        deleteButton.hidden = true;
        editButton.hidden = true;
        // Ajouter les champs de modification
        li.appendChild(editInput);
        li.appendChild(saveButton);
        li.appendChild(cancelButton);
        // Enregistrer la modification
        saveButton.addEventListener("click", () => {
            const newTitle = editInput.value.trim();
            if (newTitle === "") {
                alert("Le titre ne peut pas être vide");
                return;
            }
            span.textContent = newTitle;
            saveTasks();
            // Restaurer l'affichage
            span.hidden = false;
            statusButton.hidden = false;
            deleteButton.hidden = false;
            editButton.hidden = false;
            // Supprimer les champs de modification
            editInput.remove();
            saveButton.remove();
            cancelButton.remove();
        });
        // Annuler la modification
            cancelButton.addEventListener("click", () => {
            
                // Supprimer les champs de modification
                editInput.remove();
                saveButton.remove();
                cancelButton.remove();
            
                // Réafficher le titre
                span.hidden = false;
            
                // Réafficher les boutons d'action
                statusButton.hidden = false;
                deleteButton.hidden = false;
                editButton.hidden = false;
            
            });
            editInput.focus();
    })
    // Evènement supprimer la tâche de la liste
    deleteButton.addEventListener("click", () => {
        li.remove();
        // Sauvegarder après la suppression
        saveTasks();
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
        // Sauvegarder le nouveau statut
        saveTasks();
    });
    // Ajout des éléments dans la tâche
    li.appendChild(span);
    li.appendChild(statusButton);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    // Ajout de la tâche dans la liste
    taskList.appendChild(li);
    saveTasks();

}

// ==========================================
// RESTAURATION : Charger les tâches
// ==========================================
function loadTasks() {
    // Récupérer les tâches enregistrées
    const savedTasks = localStorage.getItem("taskflow-tasks");
    // Si aucune donnée n'existe, arrêter la fonction
    if (!savedTasks) {
        return;
    }
    // Transformer le JSON en tableau JavaScript
    const tasks = JSON.parse(savedTasks);
    // Parcourir toutes les tâches enregistrées
    tasks.forEach((task) => {
        // Créer une nouvelle tâche avec son titre
        createTask(task.title);
        // Récupérer la dernière tâche ajoutée
        const li = taskList.lastElementChild;
        //Récupérer son texte et son bouton de statut
        const span = li.querySelector("span");
        const statusButton = li.querySelector("button");
        // Restaurer son statut
        if(task.completed) {
            span.classList.add("completed");
            statusButton.textContent = "Réactiver";
        }
    });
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
});

// Restaurer les tâches au démarrage de l'application
loadTasks();