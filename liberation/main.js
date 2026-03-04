setInterval(myTimer, 1000);

function myTimer() {
  const date = new Date();
  document.getElementById("id1").innerHTML = date.toLocaleTimeString();
}