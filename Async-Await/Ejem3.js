function login(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const correctEmail = "admin@email.com";
            const correctPassword = "123456";

            if (email === correctEmail && password === correctPassword) {
                resolve("Login exitoso");
            } else {
                reject("Credenciales incorrectas");
            }
        }, 2000);
    });
}
async function startLogin() {
    try {
        const response = await login("admin@email.com", "123456");
        console.log(response);
    } catch (error) {
        console.error(error);
    }
}
startLogin();