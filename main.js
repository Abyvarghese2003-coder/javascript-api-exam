async function generateUsers()
{
    const count = usercount.value ||1
    try {
    const response = await fetch(`https://randomuser.me/api/?results=${count}`);
    const data = await response.json();
    userbox.innerHTML=""
    data.results.forEach(user=>{
        userbox.innerHTML+=
        `
         <div class="col-md-4">
                <div>
                    <img src="${user.picture.large}" alt="Profile Picture" class="rounded-circle mx-auto mb-3" width="100" height="100" />
                </div>
            </div>
        `
    })

}catch(error)
{
    userbox.innerHTML=`<p class="text-center">Failed to fetch data</p>`
    console.error(error);
    
}
}
btnid.addEventListener("click", generateUsers);