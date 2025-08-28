c0 = document.getElementById("btn");
r0 = document.getElementById("result");
c0.addEventListener("click", function () {
  test = Number(document.getElementById("EO").value);

  if (document.getElementById("EO").value.trim() === "" || isNaN(test)) {
    r0.innerHTML = " Enter a number";
  } else if (test % 2 === 0) {
    r0.innerHTML = "Even";
  } else {
    r0.innerHTML = "Odd";
  }
});

c1 = document.getElementById("gb");
r1 = document.getElementById("gr");
c1.addEventListener("click", function () {
  grades =Number(document.getElementById("g").value);

  if (document.getElementById("g").value.trim() === "" || isNaN(grades)) {
    r1.innerHTML = " Enter a number";
  } else if (grades >= 90 && grades <= 100) {
    r1.innerHTML = "A";
  } else if (grades >= 80 && grades < 90) {
    r1.innerHTML = "B";
  } else if (grades >= 70 && grades < 80) {
    r1.innerHTML = "C";
  } else if (grades >= 60 && grades < 70) {
    r1.innerHTML = "D";
  } else if (grades >= 50 && grades < 60) {
    r1.innerHTML = "E";
  } else if (grades >= 0 && grades < 50) {
    r1.innerHTML = "F";
  } else {
    r1.innerHTML = "Invalid grade";
  }
});

c2 = document.getElementById("lb");
r2 = document.getElementById("lr");
c2.addEventListener("click", function () {
  year = Number(document.getElementById("l").value);

  if (document.getElementById("l").value.trim() === "" || isNaN(year)) {
    r2.innerHTML = " Enter a number";
  } else if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    r2.innerHTML = "Leap Year";
  } else {
    r2.innerHTML = "Not a Leap Year";
  }
});

c3 = document.getElementById("cb");
r3 = document.getElementById("cr"); 
c3.addEventListener("click", function () {
  a = Number(document.getElementById("c1").value);
  b = Number(document.getElementById("c2").value);

  if (document.getElementById("c1").value.trim()=== "" || isNaN(a) || document.getElementById("c1").value.trim()=== "" || isNaN(b)) {
    r3.innerHTML = " Enter a number";
  } else if (a>b) {
    r3.innerHTML = "a is greater";
  } else if (b>a) {
    r3.innerHTML = " b is greater";
  } else {
    r3.innerHTML = " a and b are equal";
  }
});

c4 = document.getElementById("vb");
r4 = document.getElementById("vr");
c4.addEventListener("click", function () {
  char = document.getElementById("v").value.toLowerCase();

  if (char.length === 0) {
    r4.innerHTML = "Please enter a character.";
  } else if (char.length > 1) {
    r4.innerHTML = "Please enter only one character.";
  } else if ("aeiou".includes(char)) {
    r4.innerHTML = char + " is a vowel.";
  } else if (char >= 'a' && char <= 'z') {
    r4.innerHTML = char + " is a consonant.";
  } else {
    r4.innerHTML = "Please enter a valid alphabet character.";
  }
})

c5 = document.getElementById("pb");
r5 = document.getElementById("pr");
c5.addEventListener("click", function () {
  num = Number(document.getElementById("p").value);

  if (isNaN(num) || document.getElementById("p").value.trim() === "") {
    r5.innerHTML = "Please enter a valid number.";
  } else if (num > 0) {
    r5.innerHTML = num + " is Positive.";
  } else if (num < 0) {
    r5.innerHTML = num + " is Negative.";
  } else {
    r5.innerHTML = "The number is Zero.";
  }
})

c6 = document.getElementById("wb");
r6 = document.getElementById("wr");
c6.addEventListener("click", function () {
  day = Number(document.getElementById("w").value);

  if (isNaN(day) || document.getElementById("w").value.trim() === "") {
    r6.innerHTML = "Please enter a valid number.";
  } else {
    switch (day) {
      case 1:
        r6.innerHTML = "Monday";
        break;
      case 2:
        r6.innerHTML = "Tuesday";
        break;
      case 3:
        r6.innerHTML = "Wednesday";
        break;
      case 4:
        r6.innerHTML = "Thursday";
        break;
      case 5:
        r6.innerHTML = "Friday";
        break;
      case 6:
        r6.innerHTML = "Saturday";
        break;
      case 7:
        r6.innerHTML = "Sunday";
        break;
      default:
        r6.innerHTML = "Invalid input! Please enter a number between 1 and 7.";
    }
  }
})

c7 = document.getElementById("tb");
r7 = document.getElementById("tr");
c7.addEventListener("click", function () {
  side1 = Number(document.getElementById("t1").value);
  side2 = Number(document.getElementById("t2").value);
  side3 = Number(document.getElementById("t3").value);

  if (isNaN(side1) || isNaN(side2) || isNaN(side3) || document.getElementById("t1").value.trim() === "" || document.getElementById("t2").value.trim() === "" || document.getElementById("t3").value.trim() === "") {
    r7.innerHTML = "Please enter valid numbers for all sides.";
  } else if (side1 <= 0 || side2 <= 0 || side3 <= 0) {
    r7.innerHTML = "Sides must be positive numbers.";
  } else if (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1) {
    r7.innerHTML = "The sides can form a triangle.";
  } else {
    r7.innerHTML = "The sides cannot form a triangle.";
  }
})

c8 = document.getElementById("ab");
r8 = document.getElementById("ar");
c8.addEventListener("click", function () {
  age = Number(document.getElementById("a").value);

  if (isNaN(age) || document.getElementById("a").value.trim() === "") {
    r8.innerHTML = "Please enter a valid age.";
  } else if (age < 0) {
    r8.innerHTML = "Age cannot be negative.";
  } else if (age < 18) {
    r8.innerHTML = "Minor";
  } else if (age <= 65) {
    r8.innerHTML = "Adult";
  } else {
    r8.innerHTML = "Senior Citizen";
  }
})


