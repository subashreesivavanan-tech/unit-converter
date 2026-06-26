function convert() {
  let value = document.getElementById("value").value;
  let type = document.getElementById("type").value;
  let result = 0;

  if (!value) {
    alert("Enter a value");
    return;
  }

  if (type === "km-m") {
    result = value * 1000;
  } 
  else if (type === "m-km") {
    result = value / 1000;
  } 
  else if (type === "kg-g") {
    result = value * 1000;
  } 
  else if (type === "g-kg") {
    result = value / 1000;
  }

  document.getElementById("result").innerText = "Result: " + result;
}