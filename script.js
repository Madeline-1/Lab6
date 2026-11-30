const button = document.getElementById("download");
const users = document.getElementById("users");
const status = document.getElementById("status");

button.onclick = function () {

    status.textContent = "Loading...";
    users.innerHTML = "";

    fetch("https://randomuser.me/api/?results=5")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Помилка запиту");
            }

            return response.json();
        })
        .then(function (data) {

            for (let i = 0; i < data.results.length; i++) {

                let user = data.results[i];

                users.innerHTML += `
                    <div class="card">
                        <img src="${user.picture.large}" alt="User">

                        <p>City: ${user.location.city}</p>
                        <p>Cell: ${user.cell}</p>
                        <p>Country: ${user.location.country}</p>
                        <p>Email: ${user.email}</p>
                    </div>
                `;
            }

            status.textContent = "Success!";
        })
        .catch(function () {
            status.textContent = "Error!";
        });
};