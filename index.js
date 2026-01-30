  function addEvent() {
    var title = document.getElementById("title").value;
    var date = document.getElementById("date").value;
    var desc = document.getElementById("desc").value;

    var div = document.createElement("div");
    div.className = "event";
    div.innerText = title + " | " + date + " | " + desc;

    document.getElementById("events").appendChild(div);
  }

  function changeText() {
    document.getElementById("text").textContent = "Text Changed Successfully";
  }