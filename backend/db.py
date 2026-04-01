import mysql.connector

def get_db_connection():
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="kamali@1606#",
        database="safespeak"
    )

    cursor = conn.cursor()

    # VERY IMPORTANT LINE
    cursor.execute("SET time_zone = '+05:30'")

    cursor.close()
    
    return conn