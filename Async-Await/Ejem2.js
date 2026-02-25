function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Felipe" });
        }, 1500);
    });
}
function getTasksByUser(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "Estudiar Async y Await" },
                { id: 2, title: "Hacer ejercicio" },
                { id: 3, title: "Leer documentación" }
            ]);
        }, 1000);
    });
}
async function loadUserTasks() {
    try {
        const user = await getUser();
        const tasks = await getTasksByUser(user.id);

        console.log(`Usuario: ${user.name}`);
        console.log("Tareas:");
        tasks.forEach(task => {
            console.log("- " + task.title);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}
loadUserTasks();