import subprocess
import json
import openpyxl
from openpyxl.utils import get_column_letter
from openpyxl.styles import Font
from datetime import datetime
import os

from openpyxl import load_workbook
from openpyxl.styles import Font

EXCEL_FILE = "linkedin_jobs.xlsx"

# Ensure Excel file exists
if not os.path.exists(EXCEL_FILE):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.append(["Title", "Company", "Location", "Link", "Date"])  # headers
    wb.save(EXCEL_FILE)


# def save_job_to_excel(job):
#     wb = load_workbook(EXCEL_FILE)
#     ws = wb.active

#     today = datetime.today().strftime("%Y-%m-%d")
#     row = ws.max_row + 1

#     ws.cell(row=row, column=1, value=job.get("title", ""))
#     ws.cell(row=row, column=2, value=job.get("company", ""))
#     ws.cell(row=row, column=3, value=job.get("location", ""))

#     # Clickable link
#     link = job.get("link", "")
#     link_cell = ws.cell(row=row, column=4, value=link)  # text to display
#     link_cell.hyperlink = link                        # actual hyperlink
#     link_cell.font = Font(color="0000FF", underline="single")

#     ws.cell(row=row, column=5, value=today)

#     wb.save(EXCEL_FILE)

def save_jobs_to_excel(jobs):
    from openpyxl import Workbook, load_workbook
    import os

    file_path = "jobs.xlsx"

    # create new file if not exists
    if not os.path.exists(file_path):
        wb = Workbook()
        ws = wb.active
        ws.title = "Jobs"
        ws.append(["Title", "Company", "Location", "Link", "Date"])  # header
        wb.save(file_path)

    wb = load_workbook(file_path)
    ws = wb.active

    for job in jobs:  # ✅ loop through list of jobs
        row = ws.max_row + 1
        ws.cell(row=row, column=1, value=job.get("title", ""))
        ws.cell(row=row, column=2, value=job.get("company", ""))
        ws.cell(row=row, column=3, value=job.get("location", ""))
        ws.cell(row=row, column=4, value=job.get("link", ""))
        ws.cell(row=row, column=5, value=job.get("date", ""))

    wb.save(file_path)





def fetch_job(index):
    try:
        result = subprocess.run(
            ["node", "index.js", str(index)],
            capture_output=True,
            text=True
        )

        if result.returncode != 0:
            print("❌ Node.js script failed:", result.stderr.strip())
            return None

        stdout = result.stdout.strip()
        if not stdout:
            print("⚠️ No output from Node.js script")
            return None

        job_data = json.loads(stdout)
        print("✅ Fetched Job:", job_data)
        return job_data

    except json.JSONDecodeError as e:
        print("⚠️ JSON parsing error:", e, "Output was:", result.stdout)
        return None
    except Exception as e:
        print("⚠️ Error fetching job:", e)
        return None

if __name__ == "__main__":
    for i in range(100):  # fetch 10 jobs
        # job = fetch_job(i)
        # if job:
        #     save_job_to_excel(job)

        # when you fetch jobs
        jobs = fetch_job(i)  # this returns a LIST
        if jobs:
            print(f"✅ Fetched Job: {jobs}")
            save_jobs_to_excel(jobs)  # ✅ pass whole list

