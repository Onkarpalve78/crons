import cron from "node-cron";

const cronF = cron.schedule("* * * * *", () => {
  console.log("Running a task every minute");
  fetch("https://linqe.onrender.com/api/keep-alive")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Error fetching user:", error));
});
export default cronF;
