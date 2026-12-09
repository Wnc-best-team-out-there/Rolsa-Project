from contextlib import closing
import re
import sqlite3
from pathlib import Path

from flask import Blueprint, current_app, jsonify, request, session
from werkzeug.security import check_password_hash, generate_password_hash

customer_route = Blueprint("customer_route", __name__)

@customer_route.before_request
def check_request_origin():
    if request.method in ("POST", "PATCH", "DELETE"):
        origin = request.headers.get("Origin")

        if request.headers.get("Sec-Fetch-Site") == "cross-site" or (
            origin and origin.rstrip("/") != request.host_url.rstrip("/")
        ):
            return jsonify({"error": "This request must come from the Rolsa website."}), 403


CATALOG_ITEMS = [
    (
        "solar-panels",
        "Solar panels",
        "Product",
        "Generate renewable electricity for your home using sunlight.",
        "Explore residential solar panel options for your roof and household energy needs.",
        1,
    ),
    (
        "battery-storage",
        "Battery storage",
        "Product",
        "Store surplus electricity and use it when your home needs it.",
        "Home battery storage can work alongside a solar system to make more of your generated electricity available later.",
        2,
    ),
    (
        "heat-pumps",
        "Heat pumps",
        "Product",
        "An electric heating option that moves heat from the air into your home.",
        "Learn about air-source heat pumps and whether one could suit your property.",
        3,
    ),
    (
        "ev-chargers",
        "EV chargers",
        "Product",
        "Charge an electric vehicle at home with a dedicated charging point.",
        "Explore home charging options and how they can fit with your household energy setup.",
        4,
    ),
    (
        "energy-assessment",
        "Home energy assessment",
        "Service",
        "Review your home's energy use and discuss practical ways to improve it.",
        "An assessment can help identify suitable renewable energy and efficiency options for your home.",
        5,
    ),
    (
        "installation-support",
        "Installation support",
        "Service",
        "Get guidance through planning and installing a home energy system.",
        "Discuss your property, system options and installation requirements with the Rolsa team.",
        6,
    ),
    (
        "system-servicing",
        "System servicing",
        "Service",
        "Keep your renewable energy equipment checked and maintained.",
        "Ask about routine servicing for the products installed in your home.",
        7,
    ),
]


def get_db():
    connection = sqlite3.connect(current_app.config["DATABASE"])
    connection.row_factory = sqlite3.Row
    return connection


def init_db(database_path):
    Path(database_path).parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(database_path)) as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS catalog_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                name TEXT NOT NULL,
                type TEXT NOT NULL CHECK (type IN ('Product', 'Service')),
                description TEXT NOT NULL,
                details TEXT NOT NULL,
                sort_order INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS customer_accounts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                password_hash TEXT NOT NULL,
                phone TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            """
        )
        connection.executemany(
            """
            INSERT OR IGNORE INTO catalog_items
                (slug, name, type, description, details, sort_order)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            CATALOG_ITEMS,
        )
        connection.commit()


@customer_route.get("/products")
def get_products():
    with closing(get_db()) as connection:
        products = connection.execute(
            """
            SELECT id, name, type, description, details
            FROM catalog_items
            ORDER BY sort_order, name
            """
        ).fetchall()
    return jsonify([dict(product) for product in products])


def account_details(customer):
    return {
        "id": customer["id"],
        "name": customer["name"],
        "email": customer["email"],
        "phone": customer["phone"],
    }


def valid_email(email):
    return bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email))


@customer_route.post("/accounts")
def create_account():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Enter your account details."}), 400

    name = data.get("name", "").strip() if isinstance(data.get("name", ""), str) else ""
    email = data.get("email", "").strip().lower() if isinstance(data.get("email", ""), str) else ""
    password = data.get("password", "")
    if not name or len(name) > 100 or not valid_email(email):
        return jsonify({"error": "Enter a name and a valid email address."}), 400
    if not isinstance(password, str) or len(password) < 8:
        return jsonify({"error": "Your password must be at least 8 characters."}), 400

    try:
        with closing(get_db()) as connection:
            cursor = connection.execute(
                """
                INSERT INTO customer_accounts (name, email, password_hash)
                VALUES (?, ?, ?)
                """,
                (name, email, generate_password_hash(password)),
            )
            connection.commit()
            customer = connection.execute(
                "SELECT id, name, email, phone FROM customer_accounts WHERE id = ?",
                (cursor.lastrowid,),
            ).fetchone()
    except sqlite3.IntegrityError:
        return jsonify({"error": "An account with that email already exists."}), 409

    session.clear()
    session["customer_id"] = customer["id"]
    return jsonify(account_details(customer)), 201


@customer_route.post("/accounts/login")
def login_account():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Enter your email and password."}), 400

    email = data.get("email", "").strip().lower() if isinstance(data.get("email", ""), str) else ""
    password = data.get("password", "")
    if not email or not isinstance(password, str):
        return jsonify({"error": "Enter your email and password."}), 400

    with closing(get_db()) as connection:
        customer = connection.execute(
            "SELECT * FROM customer_accounts WHERE email = ?",
            (email,),
        ).fetchone()
    if customer is None or not check_password_hash(customer["password_hash"], password):
        return jsonify({"error": "Email or password is incorrect."}), 401

    session.clear()
    session["customer_id"] = customer["id"]
    return jsonify(account_details(customer))


@customer_route.get("/accounts/me")
def get_account():
    customer_id = session.get("customer_id")
    if customer_id is None:
        return jsonify({"error": "Sign in to view your account."}), 401

    with closing(get_db()) as connection:
        customer = connection.execute(
            "SELECT id, name, email, phone FROM customer_accounts WHERE id = ?",
            (customer_id,),
        ).fetchone()
    if customer is None:
        session.clear()
        return jsonify({"error": "Sign in to view your account."}), 401
    return jsonify(account_details(customer))


@customer_route.patch("/accounts/me")
def update_account():
    customer_id = session.get("customer_id")
    if customer_id is None:
        return jsonify({"error": "Sign in to update your account."}), 401

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Enter valid account details."}), 400

    with closing(get_db()) as connection:
        customer = connection.execute(
            "SELECT id, name, email, phone FROM customer_accounts WHERE id = ?",
            (customer_id,),
        ).fetchone()
        if customer is None:
            session.clear()
            return jsonify({"error": "Sign in to update your account."}), 401

        name = data.get("name", customer["name"])
        email = data.get("email", customer["email"])
        phone = data.get("phone", customer["phone"])
        if not all(isinstance(value, str) for value in (name, email, phone)):
            return jsonify({"error": "Enter valid account details."}), 400

        name = name.strip()
        email = email.strip().lower()
        phone = phone.strip()
        if not name or len(name) > 100 or not valid_email(email):
            return jsonify({"error": "Enter a name and a valid email address."}), 400

        try:
            connection.execute(
                "UPDATE customer_accounts SET name = ?, email = ?, phone = ? WHERE id = ?",
                (name, email, phone, customer_id),
            )
            connection.commit()
        except sqlite3.IntegrityError:
            return jsonify({"error": "An account with that email already exists."}), 409

        customer = connection.execute(
            "SELECT id, name, email, phone FROM customer_accounts WHERE id = ?",
            (customer_id,),
        ).fetchone()
    return jsonify(account_details(customer))


@customer_route.post("/accounts/logout")
def logout_account():
    session.clear()
    return jsonify({"message": "You have been signed out."})
