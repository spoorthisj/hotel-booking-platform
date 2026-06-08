console.log("JS is working");
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".menu-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    contents.forEach(c => c.classList.remove("active"));

    const target = tab.getAttribute("data-target");
    document.getElementById(target).classList.add("active");

  });
});

document.addEventListener("DOMContentLoaded", function () {

  const toggle = document.getElementById("pagesToggle");
  const menu = document.getElementById("dropdownMenu");

  toggle.addEventListener("click", function (e) {
    e.stopPropagation(); // better than preventDefault here
    menu.classList.toggle("show");
  });

  document.addEventListener("click", function (e) {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("show");
    }
  });

});
const form = document.getElementById("bookingForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    console.log("FORM SUBMITTED");
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      guests: document.getElementById("guests").value
    };
    console.log("Sending data:", data); 
    
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      console.log("Response received");

      const msg = await res.text();
      alert(msg);

      form.reset(); // clear after success

    } catch (err) {
      console.log(err);
      alert("Booking failed ❌");
    }
  });
}
