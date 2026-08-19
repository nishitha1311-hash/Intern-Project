const subscriptionForm = document.getElementById("subscriptionForm");
const tableBody = document.getElementById("subscriptionTableBody");
const searchInput = document.getElementById("searchInput");

const planPrices = {
  Basic: 199,
  Standard: 499,
  Premium: 999
};

function getInitial(name) {
  return name.trim().charAt(0).toUpperCase();
}

function formatDate(dateValue) {
  const date = new Date(dateValue);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function updateDashboard() {
  const rows = tableBody.querySelectorAll("tr");

  let total = rows.length;
  let active = 0;
  let expired = 0;
  let revenue = 0;

  rows.forEach(function (row) {
    const plan = row.dataset.plan;
    const status = row.dataset.status;
    const payment = row.dataset.payment;

    if (status === "Active") {
      active++;
    }

    if (status === "Expired" || status === "Cancelled") {
      expired++;
    }

    if (status === "Active" && payment === "Paid") {
      revenue += planPrices[plan];
    }
  });

  document.getElementById("totalSubscriptions").textContent = total;
  document.getElementById("activeSubscriptions").textContent = active;
  document.getElementById("expiredSubscriptions").textContent = expired;
  document.getElementById("monthlyRevenue").textContent = "₹" + revenue.toLocaleString("en-IN");
}

subscriptionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const plan = document.getElementById("planSelect").value;
  const renewalDate = document.getElementById("renewalDate").value;
  const payment = document.getElementById("paymentStatus").value;
  const status = document.getElementById("subscriptionStatus").value;

  const paymentClass = payment === "Paid" ? "paid" : "pending";
  const statusClass = status === "Active" ? "active-status" : "expired-status";

  const newRow = `
    <tr data-plan="${plan}" data-status="${status}" data-payment="${payment}">
      <td>
        <div class="customer-cell">
          <div class="table-avatar purple-avatar">${getInitial(name)}</div>
          <div>
            <strong>${name}</strong>
            <span>${email}</span>
          </div>
        </div>
      </td>
      <td>${plan}</td>
      <td>${formatDate(renewalDate)}</td>
      <td><span class="badge ${paymentClass}">${payment}</span></td>
      <td><span class="badge ${statusClass}">${status}</span></td>
      <td><button class="cancel-btn">Cancel</button></td>
    </tr>
  `;

  tableBody.insertAdjacentHTML("afterbegin", newRow);

  subscriptionForm.reset();
  updateDashboard();
});

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("cancel-btn")) {
    const row = event.target.closest("tr");

    const confirmCancel = confirm("Do you want to cancel this subscription?");

    if (confirmCancel) {
      row.dataset.status = "Cancelled";

      const statusBadge = row.querySelector("td:nth-child(5) .badge");
      statusBadge.textContent = "Cancelled";
      statusBadge.className = "badge cancelled-status";

      event.target.textContent = "Cancelled";
      event.target.disabled = true;
      event.target.style.opacity = "0.6";
      event.target.style.cursor = "not-allowed";

      updateDashboard();
    }
  }
});

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();
  const rows = tableBody.querySelectorAll("tr");

  rows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();
    if (rowText.includes(searchValue)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

updateDashboard(); 