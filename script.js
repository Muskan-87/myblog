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
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const imageFile = imageInput.files[0];

    if (!title || !content) {
        alert("Please fill all fields");
        return;
    }

    // ❌ If image too large → ignore it
    if (imageFile && imageFile.size > 200 * 1024) { // 200KB limit
        alert("Image too large! Please select a smaller image.");
        saveBlog(null);
        return;
    }

    if (imageFile) {
        const reader = new FileReader();

        reader.onload = function (e) {
            saveBlog(e.target.result);
        };

        reader.readAsDataURL(imageFile);
    } else {
        saveBlog(null);
    }
});

function saveBlog(imageData) {
    try {
        const blog = {
            id: Date.now(),
            title: titleInput.value,
            content: contentInput.value,
            image: imageData
        };

        blogs.push(blog);

        // ⚠️ Prevent storage overflow
        if (JSON.stringify(blogs).length > 4000000) {
            alert("Storage full! Old posts will be cleared.");
            blogs = [];
        }

        localStorage.setItem("blogs", JSON.stringify(blogs));

        clearForm();
        displayBlogs();
    } catch (error) {
        alert("Storage error! Clearing old data...");
        localStorage.clear();
        blogs = [];
    }
}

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