const getUsername = document.querySelector("#user") as HTMLInputElement;
const formSubmit = document.querySelector("#form") as HTMLFormElement;
const main_container = document.querySelector(".main_container") as HTMLDivElement;

// so lets define the contract of  an object
interface UserData {
    id: number;
    login: string;
    avatar_url: string;
    location: string;
    url: string;
    html_url: string;
}

async function myCustomFetcher<T>(url:string, options?: RequestInit):Promise<T> {
    const response = await fetch(url, options);

    if(!response.ok) {
        throw new Error(
            `Network response was not ok - status: ${response.status}`
        )
    }

    const data = await response.json();
    console.log(data);
    
    return data;
}

const showResultUI = (singleUser:UserData) => {
    const { avatar_url, login, html_url } = singleUser;
    main_container.insertAdjacentHTML(
        "beforeend",
        `<div class='card'>
        <img src="${avatar_url}" alt="${login}" />
        <hr />
        <div class="card-footer">
        <img src="${avatar_url}" alt="${login}" />
        <a href="${html_url}" target="_blank" rel="noopener noreferrer">.github.</a>
        </div>
        </div>
        `
    )
};

function fetchUserData(url:string){
    myCustomFetcher<UserData[]>(url, {})
        .then((userinfo) => {
            for(const singleUser of userinfo){
               showResultUI(singleUser);
            }
        })
        .catch((error) => {
            console.error(error);
        });
}

// default functin call
fetchUserData("https://api.github.com/users");

// let perform search function
formSubmit.addEventListener("submit", async(e) => {
    e.preventDefault();

    const searchTerm = getUsername.value.trim().toLowerCase();

    try{
        const url = "https://api.github.com/users";

      const allUserData = await  myCustomFetcher<UserData[]>(url,{});

        const matchingUsers = allUserData.filter((user) => {
            return user.login.toLowerCase().includes(searchTerm);
        });

        main_container.innerHTML = "";

        if(matchingUsers.length === 0) {
            main_container?.insertAdjacentHTML(
                "beforeend",
                `<p class="empty-msg">No matching user found.</p>`
            )
        } else{
            for(const singleUser of matchingUsers){
               showResultUI(singleUser); 
            }
        }

    } catch (error){
        console.log(error);
        
    }
});