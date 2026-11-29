// =====================================================
// PART 1: THE DATA (all courses and lessons live here)
// To add a new lesson, copy one lesson block and change the text.
// =====================================================
const courses = [
  {
    id: "web",
    title: "Web Basics",
    icon: "🌐",
    description: "Learn how websites work and build your own.",
    lessons: [
      {
        id: "how-the-web-works",
        title: "How the web works",
        explain: `
          <p>When you open a website, your <b>browser</b> (Chrome, Firefox...) asks a
          <b>server</b> (a computer far away) for the page.</p>
          <p>Think of a restaurant: you are the guest, the browser is the waiter,
          and the server is the kitchen. You order, the waiter brings the food.</p>
          <p>The server sends back 3 things: <b>HTML</b> (structure),
          <b>CSS</b> (looks), <b>JavaScript</b> (actions).</p>`,
        code: `<h1>My first page</h1>\n<p>The browser reads this and shows it!</p>`,
        quiz: [
          { q: "What is a browser?", options: ["A kitchen", "A program that shows websites", "A cable"], answer: 1 },
          { q: "Which computer sends you the website?", options: ["The server", "The mouse", "The printer"], answer: 0 }
        ]
      },
      {
        id: "html-basics",
        title: "HTML: the structure",
        explain: `
          <p>HTML uses <b>tags</b>. A tag is a word in angle brackets, like <code>&lt;p&gt;</code>.</p>
          <p>Most tags have an opening and a closing part:
          <code>&lt;p&gt;Hello&lt;/p&gt;</code></p>
          <p>Common tags: <code>h1</code> = big heading, <code>p</code> = text,
          <code>a</code> = link, <code>img</code> = image, <code>ul</code> and <code>li</code> = list.</p>
          <p><b>Try it:</b> change the text in the box and press Run.</p>`,
        code: `<h1>About me</h1>\n<p>My name is ... and I want to work in IT.</p>\n<ul>\n  <li>I like coding</li>\n  <li>I am learning HTML</li>\n</ul>\n<a href="https://www.google.com">A link</a>`,
        quiz: [
          { q: "Which tag makes a big heading?", options: ["<h1>", "<p>", "<li>"], answer: 0 },
          { q: "Which tag makes a link?", options: ["<img>", "<a>", "<ul>"], answer: 1 }
        ]
      },
      {
        id: "css-basics",
        title: "CSS: the look",
        explain: `
          <p>CSS changes how HTML looks: colors, size, space.</p>
          <p>A CSS rule has a <b>selector</b> (what to change) and
          <b>properties</b> (how to change it):</p>
          <pre>h1 {\n  color: blue;\n  font-size: 40px;\n}</pre>
          <p><b>Try it:</b> change <code>blue</code> to <code>red</code> and press Run.</p>`,
        code: `<style>\n  h1 { color: blue; font-size: 40px; }\n  p  { background: yellow; padding: 10px; }\n</style>\n\n<h1>Hello CSS</h1>\n<p>I can change colors!</p>`,
        quiz: [
          { q: "What does CSS do?", options: ["Changes the look", "Stores data", "Runs the server"], answer: 0 },
          { q: "Which property changes text color?", options: ["size", "color", "padding"], answer: 1 }
        ]
      },
      {
        id: "js-basics",
        title: "JavaScript: the action",
        explain: `
          <p>JavaScript makes a page <b>do things</b>: react to clicks, calculate, change text.</p>
          <p>A <b>variable</b> is a box with a name that stores a value:
          <code>let name = "Anna";</code></p>
          <p>A <b>function</b> is a small program you can use again and again.</p>
          <p><b>Try it:</b> press the button in the result, then change the message.</p>`,
        code: `<button onclick="sayHello()">Click me</button>\n<p id="text">Nothing yet...</p>\n\n<script>\n  // A function: runs when the button is clicked\n  function sayHello() {\n    let message = "Hello, I am learning JavaScript!";\n    document.getElementById("text").textContent = message;\n  }\n</script>`,
        quiz: [
          { q: "What is a variable?", options: ["A box that stores a value", "A type of cable", "A website"], answer: 0 },
          { q: "What does JavaScript do?", options: ["Makes the page do things", "Prints paper", "Cleans the PC"], answer: 0 }
        ]
      }
    ]
  },
  // These courses are "soon". Later you add "lessons: [...]" and remove "soon".
  { id: "net",   title: "Networking and IT Support", icon: "📡", description: "IP, DNS, Wi-Fi, troubleshooting.", soon: true },
  { id: "py",    title: "Python",                    icon: "🐍", description: "Your first real programming language.", soon: true },
  { id: "db",    title: "Databases and SQL",         icon: "🗄️", description: "How data is stored and found.", soon: true },
  { id: "sec",   title: "Cybersecurity",             icon: "🔐", description: "Protect systems and people.", soon: true },
  { id: "cloud", title: "Cloud and DevOps",          icon: "☁️", description: "Servers, Linux, Docker.", soon: true },
  { id: "git",   title: "Git and GitHub",            icon: "🔧", description: "Save and share your code.", soon: true }
];

// One list with ALL lessons from all courses
const allLessons = courses.flatMap(c => c.lessons || []);

// =====================================================
// PART 2: SAVING PROGRESS (in your browser)
// =====================================================
function getDone() {
  try { return JSON.parse(localStorage.getItem("done")) || []; }
  catch (e) { return []; }
}
function markDone(id) {
  const done = getDone();
  if (!done.includes(id)) {
    done.push(id);
    try { localStorage.setItem("done", JSON.stringify(done)); } catch (e) {}
  }
  updateProgress();
}
function updateProgress() {
  document.getElementById("progress").textContent =
    "✅ " + getDone().length + " / " + allLessons.length + " lessons";
}

// =====================================================
// PART 3: HOME PAGE
// =====================================================
const app = document.getElementById("app");

function showHome() {
  const done = getDone();

  // Top part: big title and a small fake code window
  let html = `
    <section class="hero">
      <div>
        <h1>Learn IT in <span>small, easy steps.</span></h1>
        <p>No stress, no big words. Read a short lesson, try the code yourself,
        and check what you learned with a quiz.</p>
        <a class="btn pink" href="#how-the-web-works">Start lesson 1</a>
      </div>
      <div class="window">
        <div class="bar"><i></i><i></i><i></i></div>
        <pre>&lt;<b>h1</b>&gt;Hello, IT!&lt;/<b>h1</b>&gt;
&lt;<b>p</b>&gt;I am <em>learning</em> to code.&lt;/<b>p</b>&gt;</pre>
      </div>
    </section>
    <h2>Courses</h2>
    <div class="grid">`;

  // One card for each course
  courses.forEach((course, i) => {
    html += `<div class="card ${i === 0 ? "big" : ""} ${course.soon ? "soon" : ""}">
      <h3><span class="icon">${course.icon}</span> ${course.title}
        ${course.soon ? '<span class="badge">soon</span>' : ""}</h3>
      <p>${course.description}</p>`;
    (course.lessons || []).forEach(lesson => {
      const on = done.includes(lesson.id) ? "on" : "";
      html += `<a class="lesson-link" href="#${lesson.id}">
        <span class="check ${on}"></span>${lesson.title}</a>`;
    });
    html += `</div>`;
  });

  html += `</div>`;
  app.innerHTML = html;
}

// =====================================================
// PART 4: LESSON PAGE
// =====================================================
function showLesson(id) {
  const index = allLessons.findIndex(l => l.id === id);
  if (index === -1) { showHome(); return; }
  const lesson = allLessons[index];
  const next = allLessons[index + 1];

  // Build the quiz
  let quizHtml = "";
  lesson.quiz.forEach((item, qi) => {
    quizHtml += `<p><b>${qi + 1}. ${item.q}</b></p>`;
    item.options.forEach((opt, oi) => {
      // Show < and > as text, not as HTML
      const safe = opt.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      quizHtml += `<button class="option" data-q="${qi}" data-o="${oi}">${safe}</button>`;
    });
  });

  app.innerHTML = `
    <a class="back" href="#home">← All courses</a>
    <h1>${lesson.title}</h1>
    <div class="card plain">${lesson.explain}</div>

    <h2>Try it yourself</h2>
    <textarea id="code" spellcheck="false"></textarea>
    <button id="run">▶ Run</button>
    <iframe id="result" sandbox="allow-scripts" title="Result"></iframe>

    <h2>Quiz</h2>
    <div class="card plain" id="quiz">${quizHtml}</div>
    <p id="message"></p>
    ${next ? `<a class="btn" href="#${next.id}">Next lesson →</a>` : ""}
  `;

  // Put the example code in the box and run it once
  const box = document.getElementById("code");
  const frame = document.getElementById("result");
  box.value = lesson.code;
  frame.srcdoc = box.value;

  // Run button: show what you typed in the result frame
  document.getElementById("run").onclick = () => { frame.srcdoc = box.value; };

  // Quiz: check each answer
  const correctQuestions = new Set();
  document.querySelectorAll(".option").forEach(btn => {
    btn.onclick = () => {
      const q = Number(btn.dataset.q);
      const o = Number(btn.dataset.o);
      if (o === lesson.quiz[q].answer) {
        btn.className = "option correct";
        correctQuestions.add(q);
      } else {
        btn.className = "option wrong";
      }
      // All questions right? Lesson done!
      if (correctQuestions.size === lesson.quiz.length) {
        markDone(lesson.id);
        document.getElementById("message").textContent = "🎉 Lesson complete!";
      }
    };
  });
}

// =====================================================
// PART 5: ROUTER (shows the right page when the link changes)
// =====================================================
function route() {
  const id = location.hash.replace("#", "");
  if (id === "" || id === "home") showHome();
  else showLesson(id);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

updateProgress();
route();