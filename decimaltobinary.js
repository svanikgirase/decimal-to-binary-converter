function convertToBinary(number) {
  let binary = "";
  while (number > 0) {
    let remainder = number % 2;
    binary = remainder + binary;
    number = Math.floor(number / 2);
  }
  return binary || "0";
}

function convertNumber() {
  let decimalNumber = document.getElementById("decimalInput").value;
  let result = convertToBinary(Number(decimalNumber));
  document.getElementById("output").textContent =
    "Binary of " + decimalNumber + " is: " + result;
}

window.addEventListener('load', () => convesrtNumber());
