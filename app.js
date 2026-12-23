const screen = document.getElementById('screen');
const appTitle = document.getElementById('appTitle');
const screenNumber = document.getElementById('screenNumber');
const backBtn = document.getElementById('backBtn');
let current = 'welcome';
let previous = 'home';

const pages = {
  welcome: {
    title: 'Welcome',
    number: '01',
    html: `<div class="welcome-art">APP LOGO / ILLUSTRATION</div>
      <h2>Welcome, Student!</h2>
      <p class="muted">Your learning journey starts here. Access your courses, tasks and profile easily.</p>
      <div class="field">Email address</div><div class="field">Password</div>
      <button class="wire-btn" data-go="home">LOGIN</button>
      <button class="wire-btn secondary" data-go="home">CONTINUE AS GUEST</button>`
  },
  home: {
    title: 'Home',
    number: '02',
    html: `<h2>Hello, Student 👋</h2><p class="muted">Here is your learning overview.</p>
      <div class="tile"><b>My learning</b><p>Continue your learning journey.</p><div class="progress"><span style="width:65%"></span></div><p>65% overall progress</p></div>
      <h3>Quick access</h3><div class="row"><button class="wire-btn" data-go="courses">Courses</button><button class="wire-btn" data-go="tasks">Tasks</button></div>
      <div class="tile"><b>Upcoming task</b><p>Complete your assignment · Due tomorrow</p><button class="wire-btn secondary" data-go="tasks">VIEW TASKS</button></div>`
  },
  courses: {
    title: 'My Courses',
    number: '03',
    html: `<h2>My Courses</h2><p class="muted">Your enrolled learning modules.</p>
      <div class="tile"><b>Python Programming</b><p>Lessons: 8 · Progress: 70%</p><div class="progress"><span style="width:70%"></span></div></div>
      <div class="tile"><b>UI / UX Design</b><p>Lessons: 6 · Progress: 45%</p><div class="progress"><span style="width:45%"></span></div></div>
      <div class="tile"><b>Data Science Basics</b><p>Lessons: 10 · Progress: 30%</p><div class="progress"><span style="width:30%"></span></div></div>
      <button class="wire-btn secondary" data-go="home">BACK TO HOME</button>`
  },
  tasks: {
    title: 'Assignments',
    number: '04',
    html: `<h2>My Tasks</h2><p class="muted">Track your assignment deadlines.</p>
      <div class="list-line"><span>Python practice</span><b>Due: 24 Dec</b></div>
      <div class="list-line"><span>Wireframe submission</span><b>Due: 25 Dec</b></div>
      <div class="list-line"><span>UI design notes</span><b>Due: 28 Dec</b></div>
      <h3>Task status</h3><div class="tile"><b>2 Pending</b><p>Complete pending tasks before their due dates.</p></div>
      <button class="wire-btn secondary" data-go="home">BACK TO HOME</button>`
  },
  profile: {
    title: 'My Profile',
    number: '05',
    html: `<div class="avatar">PHOTO</div><h2 style="text-align:center">Student Name</h2><p class="muted" style="text-align:center">student@example.com</p>
      <div class="list-line"><span>Course</span><b>AI & Data Science</b></div>
      <div class="list-line"><span>Year</span><b>3rd Year</b></div>
      <div class="list-line"><span>Student ID</span><b>STU-001</b></div>
      <button class="wire-btn secondary" data-go="home">BACK TO HOME</button>`
  }
};

function showPage(name) {
  if (!pages[name]) return;
  if (current !== name) previous = current;
  current = name;
  const page = pages[name];
  appTitle.textContent = page.title;
  screenNumber.textContent = page.number;
  screen.innerHTML = page.html;
  backBtn.classList.toggle('hidden', name === 'welcome' || name === 'home');
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === name);
  });
}
screen.addEventListener('click', e => {
  const target = e.target.closest('[data-go]');
  if (target) showPage(target.dataset.go);
});
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.screen));
});
backBtn.addEventListener('click', () => showPage(current === 'courses' || current === 'tasks' || current === 'profile' ? 'home' : previous));
showPage('welcome');
