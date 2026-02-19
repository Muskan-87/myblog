const newPostBtn = document.getElementById("newPostBtn");
const formContainer = document.getElementById("formContainer");
const savePost = document.getElementById("savePost");
const blogList = document.getElementById("blogList");

const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const imageInput = document.getElementById("imageInput");

let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

newPostBtn.addEventListener("click", () => {
    formContainer.classList.toggle("hidden");
});

savePost.addEventListener("click", () => {
    const title = titleInput.value;
    const content = contentInput.value;
    const imageFile = imageInput.files[0];

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    if (imageFile) {
        const reader = new FileReader();

        reader.onload = function(e) {
            const blog = {
                id: Date.now(),
                title,
                content,
                image: e.target.result
            };

            blogs.push(blog);
            localStorage.setItem("blogs", JSON.stringify(blogs));
            clearForm();
            displayBlogs();
        };

        reader.readAsDataURL(imageFile);
    } else {
        const blog = {
            id: Date.now(),
            title,
            content,
            image: null
        };

        blogs.push(blog);
        localStorage.setItem("blogs", JSON.stringify(blogs));
        clearForm();
        displayBlogs();
    }
});

function clearForm() {
    titleInput.value = "";
    contentInput.value = "";
    imageInput.value = "";
    formContainer.classList.add("hidden");
}

function displayBlogs() {
    blogList.innerHTML = "";

    blogs.forEach(blog => {
        const card = document.createElement("div");
        card.className = "blog-card";

        card.innerHTML = `
            ${blog.image ? `<img src="${blog.image}">` : ""}
            <h3>${blog.title}</h3>
            <p>${blog.content.substring(0, 100)}...</p>
            <button class="read-btn" onclick="readPost(${blog.id})">Read More</button>
            <button class="delete-btn" onclick="deletePost(${blog.id})">Delete</button>
        `;

        blogList.appendChild(card);
    });
}

function readPost(id) {
    const blog = blogs.find(b => b.id === id);
    alert(blog.content);
}

function deletePost(id) {
    blogs = blogs.filter(b => b.id !== id);
    localStorage.setItem("blogs", JSON.stringify(blogs));
    displayBlogs();
}

displayBlogs();