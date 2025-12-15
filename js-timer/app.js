let actionBtn = document.getElementById("actionBtn");
let timer = document.getElementById("timer");
let currState = "idle";
actionBtn.addEventListener("click", () => {
  switch (currState) {
    case "idle":
      console.log("Idle To ");
      currState = "running";
      actionBtn.innerText = "Stop";
      console.log("Running");
      break;
    case "running":
      console.log("Running to");
      currState = "completed";
      actionBtn.innerText = "Reset";
      console.log("Completed");
      break;
    case "completed":
      console.log("Completed to ");
      currState = "idle";
      actionBtn.innerText = "Start";
      console.log("Idle");
      break;
    default:
      console.log("Invalid state");
  }
});
