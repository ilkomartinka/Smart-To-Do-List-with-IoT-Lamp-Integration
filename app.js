let lastStatus = null;

async function pushLampStatus(tasks) {
  const status = tasks.some(t => !t.done) ? "red" : "green";

  if (status === lastStatus) return; 
  lastStatus = status;

  await fetch("http://localhost:3000/status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
}