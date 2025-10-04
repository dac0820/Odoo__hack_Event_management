
import requests

API_BASE_URL = "http://127.0.0.1:8000"

def create_admin():
    name = input("Enter admin name: ")
    email = input("Enter admin email: ")
    password = input("Enter admin password: ")

    user_data = {
        "name": name,
        "email": email,
        "password": password,
        "role": "Admin",
        "employee_type": "Permanent"
    }

    response = requests.post(f"{API_BASE_URL}/signup", json=user_data)

    if response.status_code == 200:
        print("Admin user created successfully!")
    else:
        print("Failed to create admin user.")
        print(response.text)

if __name__ == "__main__":
    create_admin()
