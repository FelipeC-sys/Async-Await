function getUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;

            if (success) {
                resolve([
                    { id: 1, name: "Felipe" },
                    { id: 2, name: "Carlos" },
                    { id: 3, name: "Valeria" }
                ]);
            } else {
                reject("Error al cargar los usuarios");
            }
        }, 2000);
    });
}
async function loadUsers() {
    try {
        const users = await getUsers();
        console.log("Usuarios cargados:");
        console.log(users);
    } catch (error) {
        console.error("Ocurrió un error:", error);
    }
}
loadUsers();