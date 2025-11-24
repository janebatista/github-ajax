document.addEventListener("DOMContentLoaded", function() {
    const nameElement = document.getElementById("name");
    const usernameElement = document.getElementById("username");
    const avatarElement = document.getElementById("avatar");
    const repositoriosElement = document.getElementById("repositorios");
    const followersElement = document.getElementById("followers");
    const followingElement = document.getElementById("following");
    const profileLinkElement = document.querySelector(".profile-link"); 

    fetch("https://api.github.com/users/janebatista")
        .then(function(res) {
            return res.json();
        })
        .then(function(json) {
            nameElement.innerText = json.name;
            usernameElement.innerText = `@${json.login}`;
            avatarElement.src = json.avatar_url;
            repositoriosElement.innerText = json.public_repos;
            followersElement.innerText = json.followers;
            followingElement.innerText = json.following;
            profileLinkElement.href = json.html_url;
        })
        .catch(function(erro) {
            alert("Ocorreu um erro ao buscar os dados do GitHub, tente novamente mais tarde.");
        })
})