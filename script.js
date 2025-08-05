function appendValue(value) {
  playclicksound();
  document.querySelector("#result").value += value;
}
function playclicksound(){
  const click=document.querySelector("#clickSound");
  click.currentTime=0;
  click.play();
}
function clearResult() {
  playclicksound();
  document.querySelector("#result").value = "";
}

function backspace() {
  playclicksound();
  let current = document.querySelector("#result").value;
  document.querySelector("#result").value = current.slice(0, -1);
}

function toggleSign() {
  playclicksound();
  const input = document.querySelector("#result");
  let value = input.value;

  if (value === "") return; // Nothing to toggle

  try {
    // Evaluate the expression if it's valid
    let result = eval(value);
    result = -result;
    input.value = result;
  } catch {
    input.value = "Error";
  }
}

function calculateValue() {
  playclicksound();
  let exp = document.querySelector("#result").value;
  try {
    document.querySelector("#result").value = eval(exp);
  } catch {
    document.querySelector("#result").value = "Error";
  }
}
