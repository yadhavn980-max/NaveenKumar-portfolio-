<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>My Portfolio</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', sans-serif;
      background: #f4f4f4;
      color: #333;
    }

    header {
      background: #333;
      color: #fff;
      padding: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: bold;
    }

    nav {
      display: flex;
      gap: 1rem;
    }

    nav a {
      color: white;
      text-decoration: none;
    }

    #menu-toggle {
      display: none;
      font-size: 1.5rem;
      background: none;
      border: none;
      color: white;
    }

    .hero {
      padding: 4rem 2rem;
      text-align: center;
      background: #0066cc;
      color: white;
    }

    section {
      padding: 2rem;
    }

    .project-list {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .project-card {
      background: white;
      padding: 1rem;
      border: 1px solid #ddd;
      flex: 1 1 45%;
      border-radius: 5px;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 400px;
    }

    input, textarea {
      padding: 0.75rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    button {
      padding: 0.75rem;
      background: #333;
      color: white;
      border: none;
      cursor: pointer;
    }

    footer {
      text-align: center;
      padding: 1rem;
      background: #222;
      color: white;
      margin-top: 2rem;
    }

    @media (max-width: 768px) {
      nav {
        display: none;
        flex-direction: column;
        background: #444;
        position: absolute;
        top: 60px;
        right: 10px;
        padding: 1rem;
      }

      nav a {
        padding: 0.5rem 0;
      }

      nav.show {
        display: flex;
      }

      #menu-toggle {
        display: block;
      }
    }
  </style>
</head>
<body>

  <header>
    <div class="logo">MyPortfolio</div>
    <nav id="navbar">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
    <button id="menu-toggle">☰</button>
  </header>

  <section class="hero">
    <h1>Hello, I'm Naveen kumar.R
    </h1>
    <p>Web Developer & Designer</p>
  </section>

  <section id="about">
    <h2>About Me</h2>
    <p>I’m a web developer with a passion for building clean and user-friendly websites.</p>
  </section>

  <section id="projects">
    <h2>Projects</h2>
    <div class="project-list">
      <div class="project-card">
        <h3>Project One</h3>
        <p>A simple website made with HTML, CSS, and JS.</p>
      </div>
      <div class="project-card">
        <h3>Project Two</h3>
        <p>A responsive landing page with interactive elements.</p>
      </div>
    </div>
  </section>

  <section id="contact">
    <h2>Contact Me</h2>
    <form id="contact-form">
      <input type="text" placeholder="Your Name" id="name" required />
      <input type="email" placeholder="Your Email" id="email" required />
      <textarea placeholder="Your Message" id="message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
    <p id="form-message"></p>
  </section>

  <script>
    // Toggle mobile menu
    document.getElementById("menu-toggle").addEventListener("click", function () {
      document.getElementById("navbar").classList.toggle("show");
    });

    // Form validation and fake submission
    document.getElementById("contact-form").addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const messageElement = document.getElementById("form-message");

      if (!name || !email || !message) {
        messageElement.textContent = "Please fill in all fields.";
        messageElement.style.color = "red";
        return;
      }

      messageElement.textContent = "Message sent successfully!";
      messageElement.style.color = "green";

      this.reset();
    });
  </script>

</body>
</html>n

