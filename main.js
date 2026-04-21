function countPassword() {
    let password = "";

    do {
        password = prompt("Enter a password (at least 4 characters):", "");  
    } while (password.length < 5);

    window.alert("Entered password:", password);
}
