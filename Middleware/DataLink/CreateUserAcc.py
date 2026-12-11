import json
import bcrypt
from DataLink.DatabaseConnection import get_database_connection
# Retrieve all event type records from the JSON file
def create_account(user,password,email):

    # Open the JSON file in read mode
    connection = get_database_connection()

    try:
        cursor = connection.cursor()
        bytes= password.encode('utf-8')
        salt = bcrypt.gensalt()

        hash=bcrypt.hashpw(bytes,salt)

        query = """
        INSERT INTO UserInfo (username, password, email)
        VALUES (?, ?, ?)
        """

        cursor.execute(query, (user, hash, email))


        connection.commit()

        return cursor.lastrowid
    finally:

        connection.close()