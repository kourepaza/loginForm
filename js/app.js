const loginForm = document.querySelector(".loginForm");
import {login} from "./login.js"

loginForm.addEventListener("submit",(e)=>{
    const userdata ={
        email:e.target.email.value,
        password:e.target.password.value,
    }
    login(userdata)

    e.preventDefault()
})