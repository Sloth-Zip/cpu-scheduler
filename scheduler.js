// processes: [{ id, arrival, burst, priority }]; a lower priority number runs first.
function schedule(processes, method, quantum = 2) {
  const waiting = processes
    .map((p) => ({ ...p, left: p.burst }))
    .sort((a, b) => a.arrival - b.arrival);
  const ready = [];
  const timeline = [];
  const finish = {};
  let time = 0;

  const admit = () => {
    while (waiting.length && waiting[0].arrival <= time) ready.push(waiting.shift());
  };

  // Ties go to the process that joined the ready queue first.
  const key = { SJF: "burst", SRTF: "left", Priority: "priority" }[method];

  const addSlice = (id, start, end) => {
    const last = timeline[timeline.length - 1];
    if (method !== "RR" && last && last.id === id && last.end === start) last.end = end;
    else timeline.push({ id, start, end });
  };

  while (waiting.length || ready.length) {
    admit();
    if (!ready.length) {
      addSlice("idle", time, waiting[0].arrival);
      time = waiting[0].arrival;
      continue;
    }
    if (key) ready.sort((a, b) => a[key] - b[key]);
    const p = ready.shift();

    let run = p.left;
    if (method === "RR") run = Math.min(quantum, p.left);
    // SRTF re-checks the queue whenever a new process arrives.
    if (method === "SRTF" && waiting.length) run = Math.min(p.left, waiting[0].arrival - time);

    addSlice(p.id, time, time + run);
    time += run;
    p.left -= run;
    admit(); // new arrivals queue ahead of the process that was just paused
    if (p.left > 0) ready.push(p);
    else finish[p.id] = time;
  }

  const results = processes.map((p) => {
    const turnaround = finish[p.id] - p.arrival;
    return { id: p.id, finish: finish[p.id], turnaround, waiting: turnaround - p.burst };
  });
  return { timeline, results };
}

if (typeof module !== "undefined") module.exports = { schedule };
