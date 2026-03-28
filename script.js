const passLength = document.querySelector('.enter-length')
const btnEl = document.querySelector('.btn')
const inputEl = document.getElementById('input')
const copyEl = document.querySelector('.fa-copy')
const alertEl = document.querySelector('.alert-container')


btnEl.addEventListener('click', () => {
    let chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ~!@#$%^&*()_-=+/|[]{}?:;";
    let password = ""
    if (passLength.value === "") {
        alert("Please enter the length of password!");
        return;
    }
    if (passLength.value > 14) {
        alert("Password length cannot exceed 14 characters.")
        passLength.value = "";
        return;
    }
    for (let index = 0; index < Number(passLength.value); index++) {
        let randomIndex = Math.floor(Math.random() * chars.length)
        password += chars[randomIndex]
    }
    inputEl.value = password
    alertEl.innerText = password + " Copied!"


})
copyEl.addEventListener('click', () => {
    inputEl.select();
    inputEl.setSelectionRange(0, 9999)
   
    if (inputEl.value === "") {
        alert("Password is not generated")
        return;
    }
    navigator.clipboard.writeText(inputEl.value)
    alertEl.classList.remove('active')
    passLength.value = "";
    
    setTimeout(() => {
        alertEl.classList.add('active')
        inputEl.value=""
    }, 2000);
})