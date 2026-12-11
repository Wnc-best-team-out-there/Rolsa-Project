import json
import bcrypt
from DataLink.DatabaseConnection import get_database_connection
# Retrieve all event type records from the JSON file
def change_pass(user,newpass):

    # Open the JSON file in read mode
    connection = get_database_connection()

    try:
        cursor = connection.cursor()
        bytes= newpass.encode('utf-8')
        salt = bcrypt.gensalt()

        hash=bcrypt.hashpw(bytes,salt)

        query = """
        UPDATE UserInfo
        SET password = ? WHERE username = ?
        """

        cursor.execute(query, (hash, user,))


        connection.commit()

        return True
    finally:

        connection.close()