#!/usr/bin/env python
"""
Initialize SQLite database with required tables for BMS application
"""
import sqlite3
from pathlib import Path
import sys

DB_PATH = Path('db.sqlite3')

def init_database():
    conn = sqlite3.connect(str(DB_PATH))
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS BMSApp_user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        usertype TEXT NOT NULL,
        company TEXT NOT NULL,
        branch TEXT NOT NULL,
        created_by TEXT,
        created_date TEXT,
        fyear TEXT
    )
    ''')
    
    # Check if demo user exists
    cursor.execute("SELECT COUNT(*) FROM BMSApp_user WHERE username = 'Demo'")
    if cursor.fetchone()[0] == 0:
        # Insert demo user
        cursor.execute('''
        INSERT INTO BMSApp_user (username, password, usertype, company, branch, created_date, fyear)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', ('Demo', 'Demo_1', 'Admin', 'ButterBun', 'POL', '19/12/2025', '2025'))
        print("✓ Demo user created")
    else:
        print("✓ Demo user already exists")
    
    conn.commit()
    
    # List tables
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
    tables = cursor.fetchall()
    print("\nDatabase tables:")
    for table in tables:
        print(f"  - {table[0]}")
    
    conn.close()
    print("\n✓ Database initialized successfully!")

if __name__ == '__main__':
    try:
        init_database()
    except Exception as e:
        print(f"✗ Error: {e}")
        sys.exit(1)
