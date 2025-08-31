// Login Button Functionality
document.getElementById("login-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const mobileNumber = 1234567890;
  const pinNumber = 1234;
  const mobileNumberInput = document.getElementById("phone-no").value;
  const phoneNumberValue = parseInt(mobileNumberInput);
  const pinNoInput = document.getElementById("pin-no").value;
  const pinNumberValue = parseInt(pinNoInput);
  if (phoneNumberValue === mobileNumber && pinNumberValue === pinNumber) {
    window.location.href = "./main.html";
  } else {
    // alert("Invalid Credentials");
    const newP = document.createElement("p");
    newP.innerText = "Wrong Phone Or Paswsword";
    newP.style.color = "red";
    newP.classList.add("text-center");
    document.getElementById("login-form").appendChild(newP);
  }
});
