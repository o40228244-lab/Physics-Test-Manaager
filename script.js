let students = [];
let allTests = JSON.parse(localStorage.getItem("allTests")) || [];

// ADD STUDENT
function addStudent(){
  let name = document.getElementById("studentName").value;
  if(name === "") return;

  students.push({
    name: name,
    marks: 0
  });

  document.getElementById("studentName").value = "";
  render();
}

// RENDER TABLE
function render(){

  let tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach((s, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${s.name}</td>
        <td>
          <input type="number" value="${s.marks}"
          onchange="updateMarks(${i}, this.value)">
        </td>
      </tr>
    `;
  });
}

// UPDATE MARKS
function updateMarks(i, val){
  students[i].marks = val;
}

// SAVE TEST
function saveTest(){

  let test = {
    class: document.getElementById("classSelect").value,
    date: document.getElementById("testDate").value,
    totalMarks: document.getElementById("totalMarks").value,
    students: students
  };

  allTests.push(test);

  localStorage.setItem("allTests", JSON.stringify(allTests));

  alert("Test Saved Successfully!");
}

// DOWNLOAD PROFESSIONAL PDF
function downloadPDF(){

  const { jsPDF } = window.jspdf;
  let doc = new jsPDF();

  let className = document.getElementById("classSelect").value;
  let date = document.getElementById("testDate").value;
  let total = document.getElementById("totalMarks").value;

  // TITLE
  doc.setFontSize(16);
  doc.text("PHYSICS TEST REPORT", 60, 10);

  doc.setFontSize(11);
  doc.text("Class: " + className, 10, 20);
  doc.text("Date: " + date, 80, 20);
  doc.text("Total Marks: " + total, 150, 20);

  let rows = [];

  students.forEach((s, i) => {
    rows.push([
      i+1,
      s.name,
      s.marks
    ]);
  });

  // TABLE DESIGN (LIKE WORD / EXCEL)
  doc.autoTable({
    head: [["#", "Student Name", "Marks"]],
    body: rows,
    startY: 30,
    theme: "grid",
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: 255
    },
    styles: {
      fontSize: 11
    }
  });

  doc.text("PHYSICS TEST RESULT", 60, 10);
}