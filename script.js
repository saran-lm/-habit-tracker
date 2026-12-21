
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const errorMsg = document.getElementById("errorMsg");

const doneCountEl = document.getElementById("doneCount");
const totalCountEl = document.getElementById("totalCount");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

// เพิ่มกิจกรรม
habitForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = habitInput.value.trim();

  if (title === "") {
    errorMsg.textContent = "กรุณากรอกกิจกรรมก่อนเพิ่ม";
    return;
  }

  habits.push({
    title: title,
    done: false
  });

  saveHabits();

  errorMsg.textContent = "";
  habitInput.value = "";

  renderHabits();
});

// แสดงรายการกิจกรรม
function renderHabits() {
  habitList.innerHTML = "";

  let doneCount = 0;

  habits.forEach(function(item, index) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;

    checkbox.addEventListener("change", function() {
      habits[index].done = checkbox.checked;
      saveHabits();
      renderHabits();
    });

    const span = document.createElement("span");
    span.textContent = item.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ";

    deleteBtn.addEventListener("click", function() {
      habits.splice(index, 1);
      saveHabits();
      renderHabits();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    habitList.appendChild(li);

    if (item.done) {
      doneCount++;
    }
  });

  const total = habits.length;

  let percent = 0;

  if (total > 0) {
    percent = Math.round((doneCount / total) * 100);
  }

  doneCountEl.textContent = doneCount;
  totalCountEl.textContent = total;
  progressPercent.textContent = percent + "%";
  progressFill.style.width = percent + "%";
}

renderHabits();
