import cv2
import face_recognition
import mysql.connector
import numpy as np
import os

# -------------------------------
# PROJECT ROOT (for shared uploads)
# -------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, ".."))  # Project-1 folder

# -------------------------------
# DATABASE CONNECTION
# -------------------------------
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="attendance_system"
)

cursor = db.cursor()

# -------------------------------
# LOAD KNOWN FACES FROM DATABASE
# -------------------------------
known_encodings = []
known_names = []

print("[INFO] Loading faces from database...")

cursor.execute("SELECT Name, image FROM student")
students = cursor.fetchall()

for name, image_path in students:
    # Normalize slashes from DB (Windows issue)
    image_path = image_path.replace("\\", "/")

    # Construct full path
    full_path = os.path.normpath(os.path.join(PROJECT_ROOT, image_path))

    if not os.path.exists(full_path):
        print("Trying to load:", full_path)
        print(f"[WARN] Image not found: {image_path}")
        continue

    image = cv2.imread(full_path)
    if image is None:
        print(f"[ERROR] Failed to load {image_path}")
        continue

    # Convert to RGB for face_recognition
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    face_locations = face_recognition.face_locations(image)
    encodings = face_recognition.face_encodings(image, face_locations)

    if encodings:
        known_encodings.append(encodings[0])
        known_names.append(name)
        print(f"[INFO] Loaded face for {name}")
    else:
        print(f"[WARN] No face found in {image_path}")

print(f"[INFO] {len(known_encodings)} faces loaded.")

# -------------------------------
# WEBCAM FACE RECOGNITION
# -------------------------------
cap = cv2.VideoCapture(0)
THRESHOLD = 0.45  # Adjust 0.4-0.6 for your dataset

# List to store recognized students (no duplicates)
recognized_students = []

while True:
    ret, frame = cap.read()
    if not ret:
        print("[ERROR] Failed to grab frame")
        break

    rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    face_locations = face_recognition.face_locations(rgb_frame)
    face_encodings = face_recognition.face_encodings(rgb_frame, face_locations)

    for (top, right, bottom, left), face_encoding in zip(face_locations, face_encodings):
        matches = face_recognition.compare_faces(known_encodings, face_encoding)
        name = "Unknown"

        face_distances = face_recognition.face_distance(known_encodings, face_encoding)

        if len(face_distances) > 0:
            best_match_index = np.argmin(face_distances)
            if matches[best_match_index] and face_distances[best_match_index] < THRESHOLD:
                name = known_names[best_match_index]

                # Add to recognized_students if not already in list
                if name not in recognized_students:
                    recognized_students.append(name)
                    print(f"[INFO] {name} recognized and added to the list.")

        # Draw rectangle and label
        cv2.rectangle(frame, (left, top), (right, bottom), (0, 255, 0), 2)
        cv2.putText(frame, name, (left, top - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2)

    cv2.imshow("Face Recognition", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()

# Print all recognized students after closing camera
print("\n[INFO] All recognized students:")
for student in recognized_students:
    print(student)
