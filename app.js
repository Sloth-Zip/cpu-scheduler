const $ = (id) => document.getElementById(id);

function addRow(arrival = 0, burst = 1, priority = 1) {
  const tr = document.createElement("tr");
  tr.innerHTML = `<th></th>
    <td><input type="number" min="0" max="999" value="${arrival}" aria-label="Arrival time"></td>
    <td><input type="number" min="1" max="999" value="${burst}" aria-label="Burst time"></td>
    <td><input type="number" min="0" max="999" value="${priority}" aria-label="Priority"></td>
    <td><button type="button" aria-label="Remove process">✕</button></td>`;
  tr.querySelector("button").onclick = () => { tr.remove(); number(); };
  $("rows").append(tr);
  number();
}

function number() {
  [...$("rows").children].forEach((tr, i) => (tr.firstElementChild.textContent = `P${i + 1}`));
}

function read() {
  return [...$("rows").children].map((tr) => {
    const [arrival, burst, priority] = [...tr.querySelectorAll("input")].map((i) => (i.value === "" ? NaN : Number(i.value)));
    return { id: tr.firstElementChild.textContent, arrival, burst, priority };
  });
}

function run() {
  const list = read();
  const quantum = Number($("quantum").value);
  const whole = (n, min) => Number.isInteger(n) && n >= min && n <= 999;
  const ok = list.length && whole(quantum, 1) &&
    list.every((p) => whole(p.arrival, 0) && whole(p.burst, 1) && whole(p.priority, 0));
  $("error").textContent = ok ? "" : "Use whole numbers up to 999. Burst time and quantum must be at least 1.";
  $("output").hidden = !ok;
  if (!ok) return;

  const { timeline, results } = schedule(list, $("method").value, quantum);
  $("gantt").innerHTML = timeline.map((s) =>
    `<div class="${s.id === "idle" ? "idle" : ""}" style="flex:${s.end - s.start} 0 4rem"><b>${s.id}</b><small>${s.start}–${s.end}</small></div>`).join("");
  $("results").innerHTML = "<tr><th>Process</th><th>Finish</th><th>Turnaround</th><th>Waiting</th></tr>" +
    results.map((r) => `<tr><th>${r.id}</th><td>${r.finish}</td><td>${r.turnaround}</td><td>${r.waiting}</td></tr>`).join("");
  const avg = (k) => (results.reduce((sum, r) => sum + r[k], 0) / results.length).toFixed(2);
  $("averages").textContent = `Average waiting: ${avg("waiting")}. Average turnaround: ${avg("turnaround")}.`;
}

$("add").onclick = () => { if ($("rows").children.length < 20) addRow(); };
$("run").onclick = run;
addRow(0, 5, 2);
addRow(1, 3, 1);
addRow(2, 1, 3);
run();
