const display = document.getElementById("hisob")
function append(value){
    hisob.value += value;
}

function clearDisplay(){
    hisob.value = hisob.value.slice(0, -1);
}

function calculate(){
    try{
       hisob.value = eval(hisob.value)
    }catch(e){
        hisob.value = "error";
    }
}

let display1 = document.getElementById("hisob");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

 
function percent() {
  try {
    let exp = display.value;

    // oxirgi sonni topamiz
    let match = exp.match(/(\d+\.?\d*)$/);
    if (!match) return;

    let number = parseFloat(match[1]);
    let base = exp.slice(0, exp.length - match[1].length);

    // agar oldin + yoki - bo‘lsa
    if (base.endsWith("+") || base.endsWith("-")) {
      let baseValue = eval(base.slice(0, -1));
      let percentValue = (baseValue * number) / 100;
      display.value = base + percentValue;
    }
    // agar * yoki / bo‘lsa
    else if (base.endsWith("*") || base.endsWith("/")) {
      display.value = base + (number / 100);
    }
    // oddiy foiz
    else {
      display.value = number / 100;
    }
  } catch {
    display.value = "Error";
  }
}
