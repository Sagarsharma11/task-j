

// import puppeteer from "puppeteer-extra";
// import StealthPlugin from "puppeteer-extra-plugin-stealth";

// puppeteer.use(StealthPlugin());

// function delay(ms) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// async function fetchJobs(
//   role = "backend developer",
//   location = "Bengaluru, Karnataka, India",
//   limit = 5
// ) {
//   const url = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
//     role
//   )}&location=${encodeURIComponent(location)}&f_AL=true`;

//   const browser = await puppeteer.launch({ headless: true });
//   const page = await browser.newPage();

//   await page.goto(url, { waitUntil: "domcontentloaded" });
//   await delay(5000);

//   const jobs = await page.$$eval(".base-card", (jobEls) =>
//     jobEls.map((job) => ({
//       title:
//         job.querySelector(".base-search-card__title")?.innerText.trim() ||
//         "N/A",
//       company:
//         job.querySelector(".base-search-card__subtitle")?.innerText.trim() ||
//         "N/A",
//       location:
//         job.querySelector(".job-search-card__location")?.innerText.trim() ||
//         "N/A",
//       link: job.querySelector("a")?.href || "N/A",
//       date:
//         job.querySelector("time")?.getAttribute("datetime") ||
//         new Date().toISOString().split("T")[0],
//     }))
//   );

//   await browser.close();
//   return jobs.slice(0, limit);
// }

// // run immediately & print JSON
// fetchJobs("backend developer", "Bengaluru, Karnataka, India", 5).then((jobs) => {
//   console.log(JSON.stringify(jobs, null, 2));
// });


import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

puppeteer.use(StealthPlugin());

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ✅ Helper: only keep jobs <= 7 days old
function isWithinOneWeek(dateStr) {
  if (!dateStr) return false;

  const jobDate = new Date(dateStr);
  const today = new Date();
  const diffDays = (today - jobDate) / (1000 * 60 * 60 * 24);

  return diffDays <= 7;
}

async function fetchJobs(
  role = "backend developer",
  location = "Bengaluru, Karnataka, India",
  limit = 5
) {
  const url = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
    role
  )}&location=${encodeURIComponent(location)}&f_AL=true`;

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: "domcontentloaded" });
  await delay(5000);

  let jobs = await page.$$eval(".base-card", (jobEls) =>
    jobEls.map((job) => ({
      title:
        job.querySelector(".base-search-card__title")?.innerText.trim() || "N/A",
      company:
        job.querySelector(".base-search-card__subtitle")?.innerText.trim() ||
        "N/A",
      location:
        job.querySelector(".job-search-card__location")?.innerText.trim() ||
        "N/A",
      link: job.querySelector("a")?.href || "N/A",
      date:
        job.querySelector("time")?.getAttribute("datetime") ||
        new Date().toISOString().split("T")[0],
    }))
  );

  // ✅ Filter out jobs older than 7 days
  jobs = jobs.filter((job) => isWithinOneWeek(job.date));

  await browser.close();
  return jobs.slice(0, limit);
}

// run immediately & print JSON
fetchJobs("backend developer", "Bengaluru, Karnataka, India", 10).then((jobs) => {
  console.log(JSON.stringify(jobs, null, 2));
});
