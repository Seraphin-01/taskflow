// Récupération des éléments HTML
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");

// Ecoute de la soumission du formulaire
taskForm.addEventListener("submit",function(event) {
    // Empêcher le rechargement de la page
    event.preventDefault();
    // Récupérer le texte saisi
    const title = taskTitle.value.trim();
    // Vérifier que le champ n'est pas vide
    if (title === "") {
        return;
    }
    // Créer un élément HTML li
    const li = document.createElement("li");
    // Insérer le texte de la tâche sans interpréter du HTML
    li.textContent = title;
    // Ajouter la tâche dans la liste
    taskList.appendChild(li);
    // Vider le champ de saisie
    taskTitle.value = "";
});
