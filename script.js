function showMessage() {
    const messages = [
        "You're doing great! Keep learning 😄",
        "Web development is fun, right?",
        "Your ApexPlanet task is almost done!",
        "Nice click! Want more features?",
        "HTML + CSS + JS = Power 💪"
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    alert(randomMessage);
}

// Advanced Extra Feature: Greeting based on time
window.onload = () => {
    const hour = new Date().getHours();
    let greet = "";

    if (hour < 12) greet = "Good Morning!";
    else if (hour < 18) greet = "Good Afternoon!";
    else greet = "Good Evening!";

    console.log("Greeting:", greet);
};
s