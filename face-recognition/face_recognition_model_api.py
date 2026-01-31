from flask import Flask, jsonify
import cv2
import face_recognition
import mysql.connector
import numpy as np
import os
import time
from flask import request
from datetime import date
from flask_cors import CORS




app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

print("[INFO] Face Recognition API Loaded")

# -------------------------------
# PROJECT ROOT
# -------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, ".."))

# -------------------------------
# DATABASE
# -------------------------------
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="attendance_system"
)
cursor = db.cursor()

# -------------------------------
# LOAD KNOWN FACES
# -------------------------------
known_encodings = []
known_names = []

print("[INFO] Loading faces from DB...")

cursor.execute("SELECT Name, image FROM student")
students = cursor.fetchall()

for name, image_path in students:
    image_path = image_path.replace("\\", "/")
    full_path = os.path.normpath(os.path.join(PROJECT_ROOT, image_path))

    if not os.path.exists(full_path):
        print("[WARN] Image not found:", full_path)
        continue

    image = cv2.imread(full_path)
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    encodings = face_recognition.face_encodings(image)
    if encodings:
        known_encodings.append(encodings[0])
        known_names.append(name)
        print(f"[INFO] Loaded {name}")

print(f"[INFO] Total faces loaded: {len(known_names)}")

# -------------------------------
# ATTENDANCE FUNCTION (AUTO STOP)
# -------------------------------
def take_attendance(course_id):
    cap = cv2.VideoCapture(0)
    recognized_students = []
    THRESHOLD = 0.45
    DURATION = 30  # seconds

    start_time = time.time()
    print("[INFO] Attendance started (15 minutes)...")

    while True:
        ret, frame = cap.read()
        if not ret:
            print("[ERROR] Camera frame not received")
            break

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        locations = face_recognition.face_locations(rgb)
        encodings = face_recognition.face_encodings(rgb, locations)

        for (top, right, bottom, left), encoding in zip(locations, encodings):
            distances = face_recognition.face_distance(known_encodings, encoding)

            if len(distances) == 0:
                continue

            best_match = np.argmin(distances)

            if distances[best_match] < THRESHOLD:
                name = known_names[best_match]

                if name not in recognized_students:
                    recognized_students.append(name)
                    print(f"[ATTENDANCE] {name} marked present")

                cv2.rectangle(frame, (left, top), (right, bottom), (0, 255, 0), 2)
                cv2.putText(
                    frame, name,
                    (left, top - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8,
                    (0, 255, 0), 2
                )

        # Show remaining time
        elapsed = int(time.time() - start_time)
        remaining = max(0, DURATION - elapsed)

        minutes = remaining // 60
        seconds = remaining % 60
        time_text = f"{minutes:02d}:{seconds:02d}"

        cv2.putText(
            frame,
            f"Time left: {time_text}",
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            1,
            (0, 0, 255),
            2
        )

        cv2.imshow("Attendance Camera", frame)

        # Auto stop after 15 minutes
        if elapsed >= DURATION:
            print("[INFO] Attendance time finished")
            break

        cv2.waitKey(1)


    cap.release()
    cv2.destroyAllWindows()

    # ---- SAVE ATTENDANCE TO DB ----
    for student_name in recognized_students:
        student_id = get_student_id(student_name)
        if student_id:
            save_attendance(student_id, course_id)

    print("[INFO] Students attended:", recognized_students)
    return recognized_students

# -------------------------------
# API ENDPOINT
# -------------------------------
@app.route("/takeAttendance", methods=["POST"])
def take_attendance_api():
    course_id = get_current_course_session()    

    if not course_id:
        return jsonify({"success": False, "message": "course_id required"}), 400

    print(f"[API] Attendance started for course {course_id}")

    students = take_attendance(course_id)

    return jsonify({
        "success": True,
        "students": students
    })

def get_student_id(student_name):
    cursor.execute(
        "SELECT ID FROM student WHERE Name = %s",
        (student_name,)
    )
    result = cursor.fetchone()
    return result[0] if result else None


def save_attendance(student_id, course_id):
    today = date.today()

    # Prevent duplicate attendance for same course & day
    cursor.execute(
        """
        SELECT id FROM attendance
        WHERE student_id = %s AND course_id = %s AND date = %s
        """,
        (student_id, course_id, today)
    )

    if cursor.fetchone():
        print(f"[INFO] Attendance already exists (student {student_id})")
        return

    cursor.execute(
        """
        INSERT INTO attendance (student_id, course_id, date, status)
        VALUES (%s, %s, %s, %s)
        """,
        (student_id, course_id, today, "Present")
    )

    db.commit()
    print(f"[DB] Attendance saved → student {student_id}, course {course_id}")

from datetime import datetime, date

def get_current_course_session():
    now = datetime.now()
    today = date.today()

    cursor.execute("""
        SELECT cs.course_id
        FROM course_session cs
        WHERE cs.date = %s
          AND cs.start_time <= %s
          AND cs.end_time >= %s
        LIMIT 1
    """, (today, now.time(), now.time()))

    result = cursor.fetchone()
    if result:
        return result[0]
    return None



# -------------------------------
# RUN SERVER
# -------------------------------
if __name__ == "__main__":
    print("[INFO] Face API running on port 5001")
    app.run(host="0.0.0.0", port=5001, debug=True)
