const blogs = [
  {
    title: "CSS Grid is Still Underrated",
    category: "Design",
    excerpt: "CSS Grid unlocks layouts you didn’t know were possible.",
    author: "Gargi",
    time: "5 min read",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
  },
  {
    title: "How AI Is Changing Frontend Development",
    category: "AI",
    excerpt: "From Copilot to UI generators, frontend is evolving fast.",
    author: "Alex",
    time: "6 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
  },
  {
    title: "Startup Lessons No One Tells You",
    category: "Startup",
    excerpt: "The uncomfortable truths behind building something real.",
    author: "Neha",
    time: "7 min read",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf"
  },
  {
    title: "JavaScript Patterns You Should Know",
    category: "Tech",
    excerpt: "Write scalable, readable, maintainable JavaScript.",
    author: "Rahul",
    time: "4 min read",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f"
  }
];

const grid = document.getElementById("blogGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "All";

function renderBlogs(data) {
  grid.innerHTML = "";

  if (data.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  data.forEach(blog => {
    const card = document.createElement("div");
    card.className = "blog-card";

    card.innerHTML = `
      <img src="${blog.image}" alt="${blog.title}" />
      <div class="blog-content">
        <span class="tag ${blog.category}">${blog.category}</span>
        <h3 class="blog-title">${blog.title}</h3>
        <p class="blog-excerpt">${blog.excerpt}</p>
        <div class="blog-meta">
          <span>${blog.author}</span>
          <span>${blog.time}</span>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function filterBlogs() {
  const query = searchInput.value.toLowerCase();

  const filtered = blogs.filter(blog => {
    const matchCategory =
      activeCategory === "All" || blog.category === activeCategory;
    const matchSearch =
      blog.title.toLowerCase().includes(query) ||
      blog.excerpt.toLowerCase().includes(query);

    return matchCategory && matchSearch;
  });

  renderBlogs(filtered);
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    filterBlogs();
  });
});

searchInput.addEventListener("input", filterBlogs);

renderBlogs(blogs);
