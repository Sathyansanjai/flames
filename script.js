document.getElementById("calculate").addEventListener("click", function () {
  let name1 = document.getElementById("name1").value.toLowerCase().replace(/\s/g, "");
  let name2 = document.getElementById("name2").value.toLowerCase().replace(/\s/g, "");

  if (!name1 || !name2) {
    document.getElementById("result").innerText = "Please enter both names.";
    return;
  }

  // Remove common letters
  let name1Arr = name1.split("");
  let name2Arr = name2.split("");

  for (let i = 0; i < name1Arr.length; i++) {
    let index = name2Arr.indexOf(name1Arr[i]);
    if (index !== -1) {
      name1Arr.splice(i, 1);
      name2Arr.splice(index, 1);
      i--; // Adjust index after removal
    }
  }

  let count = name1Arr.length + name2Arr.length;

  let flames = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Siblings"];
  let index = 0;

  while (flames.length > 1) {
    index = (index + count - 1) % flames.length;
    flames.splice(index, 1);
  }

  document.getElementById("result").innerText = `Your relationship is: ${flames[0]}`;
});