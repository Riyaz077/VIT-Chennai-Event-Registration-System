const sample = [
  { id: 1, title: "Tech Quiz", date: "2022-02-18", venue: "Mahatma Gandhi Auditorium (MG Auditorium)", seats: 60 },
  { id: 2, title: "Cultural Night", date: "2022-04-08", venue: "AB1 Amphitheatre", seats: 200 }
];
// Sample data only: these are not real students or addresses.
const names = "Arun Kumar,Priya,Karthik Raja,Divya Bharathi,Vignesh,Kavya,Surya Prakash,Nandhini,Praveen Kumar,Swetha,Dinesh Babu,Keerthana,Harish Raghavan,Aishwarya,Sanjay,Deepika,Ramesh Kannan,Sowmiya,Ashwin,Pavithra,Gokul Nath,Anitha,Manikandan,Revathi,Saravanan,Janani,Bharath Kumar,Monisha,Naveen,Gayathri,Vijay Anand,Lavanya,Senthil Kumar,Ramya,Aravind Swaminathan,Sandhiya,Prakash Raj,Yamini,Hari Prasad,Bhuvaneshwari,Muthu Kumaran,Abinaya,Sathish,Dharani,Kishore,Mythili,Balaji,Oviya,Ganesh Moorthy,Indhumathi,Vasanth,Meenakshi,Elango,Kalaivani,Prabhu Deva,Thenmozhi,Rajkumar,Kanimozhi,Selvam,Yazhini,Iniyan,Tamilselvi,Kathiravan,Malarvizhi,Tamizharasan,Nivetha,Ezhil Arasan,Poongodi,Mugilan,Sivaranjani,Nithish Kumar,Harini,Akash,Subhashini,Sridhar,Vaishnavi,Guru Prasad,Shalini,Madhan,Preethi,Lokesh,Dhivya,Yogesh".split(",");
const defaults = names.map((name, i) => ({
  ticket: "T" + (1001 + i),
  name,
  email: name.toLowerCase().replace(/ /g, ".") + "@example.com",
  regNo: (i % 2 ? "21BEC" : "21BCE") + (1001 + i),
  eventId: i % 2 ? 2 : 1
}));
const load = (key, fallback) => JSON.parse(localStorage.getItem(key)) || fallback;
let events = load("vit-events", sample);
let registrations = load("vit-registrations", defaults);

const $ = (s) => document.querySelector(s);
const save = () => {
  localStorage.setItem("vit-events", JSON.stringify(events));
  localStorage.setItem("vit-registrations", JSON.stringify(registrations));
};
const taken = (id) => registrations.filter((r) => r.eventId === id).length;
const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

function render() {
  const list = $("#eventList");
  const select = $("#registerForm select");
  list.replaceChildren();
  select.replaceChildren();
  events.forEach((e) => {
    const left = e.seats - taken(e.id);
    const item = make("li", "");
    item.append(make("h3", e.title), make("p", new Date(e.date + "T00:00").toLocaleDateString("en-IN", { dateStyle: "long" })), make("p", e.venue), make("p", `${left} of ${e.seats} seats left`));
    list.append(item);
    const option = new Option(left > 0 ? e.title : `${e.title} (full)`, e.id);
    option.disabled = left <= 0;
    select.add(option);
  });

  const body = $("#participants");
  body.replaceChildren();
  $("#count").textContent = registrations.length;
  registrations.forEach((r) => {
    const row = make("tr", "");
    const event = events.find((e) => e.id === r.eventId);
    [r.ticket, r.name, r.email, r.regNo, event.title].forEach((v) => row.append(make("td", v)));
    const remove = make("button", "Remove");
    remove.onclick = () => {
      registrations = registrations.filter((x) => x !== r);
      save(); render();
    };
    const cell = make("td", "");
    cell.append(remove);
    row.append(cell);
    body.append(row);
  });
}

$("#registerForm").onsubmit = (ev) => {
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(ev.target));
  data.eventId = Number(data.eventId);
  data.regNo = data.regNo.trim().toUpperCase();
  if (registrations.some((r) => r.eventId === data.eventId && r.regNo === data.regNo)) {
    $("#message").textContent = "This register number is already registered for this event.";
    return;
  }
  data.ticket = "T" + Date.now().toString().slice(-6);
  registrations.push(data);
  save(); ev.target.reset(); render();
  $("#message").textContent = `Registered. Your ticket ID is ${data.ticket}.`;
};

$("#eventForm").onsubmit = (ev) => {
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(ev.target));
  events.push({ ...data, id: Date.now(), seats: Number(data.seats) });
  save(); ev.target.reset(); render();
  $("#message").textContent = "Event added.";
};

$("#exportBtn").onclick = () => {
  const clean = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const rows = [["Ticket", "Name", "Email", "RegNo", "Event"]].concat(
    registrations.map((r) => [r.ticket, r.name, r.email, r.regNo, events.find((e) => e.id === r.eventId).title])
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(clean).join(",")).join("\n")], { type: "text/csv" }));
  link.download = "participants.csv";
  link.click();
};

document.querySelectorAll("nav button").forEach((button) => {
  button.onclick = () => {
    document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b === button));
    $("#events").hidden = button.dataset.view !== "events";
    $("#admin").hidden = button.dataset.view !== "admin";
    $("#message").textContent = "";
  };
});

render();
