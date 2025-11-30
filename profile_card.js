const nameInput = document.getElementById("name-input");
const titleInput = document.getElementById("title-input");
const bioInput = document.getElementById("bio-input");
const profileName = document.getElementById("profile-name");
const profileTitle = document.getElementById("profile-title");
const profileBio = document.getElementById("profile-bio");
const updateButton = document.getElementById("update-card");
const toggleThemeBtn = document.getElementById("toggle-theme");
const profileCounter = document.getElementById("profile-counter");

let count = "";

toggleThemeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

updateButton.addEventListener("click", () => {
  const nameValue = nameInput.value.trim();
  const titleValue = titleInput.value.trim();
  const bioValue = bioInput.value.trim();

  if (nameValue) {
    profileName.textContent = nameValue;
  }

  if (titleValue) {
    profileTitle.textContent = titleValue;
  }

  if (bioValue) {
    profileBio.textContent = bioValue;
  }

  if (bioValue || titleValue || nameValue) {
    count = +count + 1;
    profileCounter.textContent = count;
  }

  nameInput.value = "";
  titleInput.value = "";
  bioInput.value = "";
});
