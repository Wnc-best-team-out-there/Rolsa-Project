import tempfile
import unittest
import sqlite3
from contextlib import closing
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app import app, init_db


class Release02Tests(unittest.TestCase):
    def setUp(self):
        self.database_directory = tempfile.TemporaryDirectory()
        self.previous_database = app.config.get("DATABASE")
        app.config["DATABASE"] = str(Path(self.database_directory.name) / "test.db")
        init_db(app.config["DATABASE"])
        self.client = app.test_client()

    def tearDown(self):
        if self.previous_database is None:
            app.config.pop("DATABASE", None)
        else:
            app.config["DATABASE"] = self.previous_database
        self.database_directory.cleanup()

    def test_catalog_includes_products_and_services(self):
        response = self.client.get("/api/products")

        self.assertEqual(response.status_code, 200)
        products = response.get_json()
        self.assertTrue(any(item["type"] == "Product" for item in products))
        self.assertTrue(any(item["type"] == "Service" for item in products))
        self.assertTrue(all(item["name"] and item["description"] for item in products))

    def test_customer_can_register_manage_and_access_account(self):
        response = self.client.post(
            "/api/accounts",
            json={
                "name": "Alex Customer",
                "email": "alex@example.com",
                "password": "safe-password-1",
            },
        )

        self.assertEqual(response.status_code, 201)
        self.assertNotIn("password", response.get_json())
        self.assertEqual(self.client.get("/api/accounts/me").status_code, 200)

        response = self.client.patch(
            "/api/accounts/me",
            json={"name": "Alex Green", "phone": "0123456789"},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()["name"], "Alex Green")
        self.assertEqual(response.get_json()["phone"], "0123456789")

        self.client.post("/api/accounts/logout")
        self.assertEqual(self.client.get("/api/accounts/me").status_code, 401)

        response = self.client.post(
            "/api/accounts/login",
            json={"email": "ALEX@example.com", "password": "safe-password-1"},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()["name"], "Alex Green")

    def register_customer(self, email="alex@example.com"):
        return self.client.post(
            "/api/accounts",
            json={"name": "Alex Customer", "email": email, "password": "safe-password-1"},
        )

    def test_account_rejects_cross_site_updates(self):
        self.register_customer()
        response = self.client.patch(
            "/api/accounts/me",
            json={"name": "Unwanted change"},
            headers={"Origin": "https://another-site.example"},
        )
        self.assertEqual(response.status_code, 403)
        self.assertEqual(self.client.get("/api/accounts/me").get_json()["name"], "Alex Customer")

    def test_account_validation_and_password_storage(self):
        self.assertEqual(self.client.get("/api/accounts/me").status_code, 401)
        self.assertEqual(self.client.patch("/api/accounts/me", json={"name": "Alex"}).status_code, 401)
        for data in ([], None, {"name": None}, {"name": "Alex", "email": "invalid", "password": "short"}):
            with self.subTest(data=data):
                self.assertEqual(self.client.post("/api/accounts", json=data).status_code, 400)

        self.assertEqual(self.register_customer().status_code, 201)
        self.assertEqual(self.register_customer("ALEX@example.com").status_code, 409)
        with closing(sqlite3.connect(app.config["DATABASE"])) as connection:
            stored = connection.execute("SELECT password_hash FROM customer_accounts").fetchone()[0]
        self.assertNotEqual(stored, "safe-password-1")
        self.assertEqual(self.client.patch("/api/accounts/me", json={"email": "invalid"}).status_code, 400)
        self.assertEqual(self.client.patch("/api/accounts/me", json={"phone": None}).status_code, 400)
        self.client.post("/api/accounts/logout")
        self.assertEqual(self.client.post("/api/accounts/login", json={"email": "alex@example.com", "password": "wrong"}).status_code, 401)
        self.assertEqual(self.client.post("/api/accounts/login", json=[]).status_code, 400)

    def test_customer_cannot_edit_another_account(self):
        first = self.register_customer().get_json()
        other_client = app.test_client()
        other_client.post("/api/accounts", json={"name": "Sam", "email": "sam@example.com", "password": "safe-password-2"})
        response = self.client.patch("/api/accounts/me", json={"id": first["id"] + 1, "name": "Alex Green"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(other_client.get("/api/accounts/me").get_json()["name"], "Sam")
        self.assertEqual(self.client.patch("/api/accounts/me", json={"email": "sam@example.com"}).status_code, 409)

    def test_database_setup_preserves_existing_data(self):
        with closing(sqlite3.connect(app.config["DATABASE"])) as connection:
            connection.execute("CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT)")
            connection.execute("INSERT INTO t (name) VALUES (?)", ("Existing record",))
            connection.commit()
        self.register_customer()
        before = self.client.get("/api/products").get_json()
        init_db(app.config["DATABASE"])
        self.assertEqual(self.client.get("/api/products").get_json(), before)
        with closing(sqlite3.connect(app.config["DATABASE"])) as connection:
            self.assertEqual(connection.execute("SELECT name FROM t").fetchone()[0], "Existing record")
            self.assertEqual(connection.execute("SELECT count(*) FROM customer_accounts").fetchone()[0], 1)


if __name__ == "__main__":
    unittest.main()
