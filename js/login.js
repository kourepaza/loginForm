export async function login (user){
    const res = await fetch("http://reqres.in/api/login" ,{
        method:"POST",
        body:JSON.stringify(user),
        headers:{
            "Content-Type" : "application/json",
        }
    })
    const data =await res.json();
    
    console.log(data)
}