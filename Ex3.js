let counter = 0;
let option;

do {
    option = parseInt(prompt(
        `📌 Counter value: ${counter}\n` +
        `Choose an option:\n` +
        `1. Increment counter\n` +
        `2. Decrement counter\n` +
        `4. Exit`
    ));

    switch (option) {
        case 1:
            counter++;
            alert(`Counter increased: ${counter}`);
            break;

        case 2:
            counter--;
            alert(`Counter decreased: ${counter}`);
            break;

        case 4:
            alert("Exiting program...");
            break;

        default:
            alert("❌ Invalid option. Please try again.");
            break;
    }

} while (option !== 4);