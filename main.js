const userName = document.getElementById("username");
const userInfo = document.getElementById("userinfo");
const confirmBtn = document.getElementById("confirm");
const bioData = document.getElementById("bioData");
const userImage = document.getElementById("myImage");

async function getUSerInfo() {
    // Reset UI state
    userInfo.innerHTML = "Loading... 🫴";
    userInfo.style.color = "#333";
    bioData.innerHTML = "";
    userImage.style.display = "none"; // Hide previous image while loading

    try {
        const USERNAME = userName.value.trim(); // Trim removes accidental spaces
        
        if (!USERNAME) {
            userInfo.innerHTML = "Please enter a name.";
            return;
        }

        const response = await fetch(`https://api.github.com/users/${USERNAME}`);
        
        // CHECK FOR 404
        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();
        console.log(data);

        userImage.src = data.avatar_url; 
        userImage.alt = `${data.login}'s profile`;
        userImage.style.display = "block"; // Show image only on success

        userInfo.innerHTML = data.name || data.login;
        userInfo.style.fontWeight = "bold";

        // Pro Tip: Using template literals for cleaner bio
        bioData.innerHTML = `
            ${data.bio || "No bio available."} <br>
            <strong>Repositories:</strong> ${data.public_repos}
        `;

    } catch (error) {
        userInfo.innerHTML = "User not found ❌";
        userInfo.style.color = "red";
        userImage.style.display = "none"; 
        bioData.innerHTML = "";
        console.log("Error:", error);
    }
}

confirmBtn.addEventListener("click", () => {
    getUSerInfo();
});

// Feature: Allow pressing "Enter" key to search
userName.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getUSerInfo();
    }
});