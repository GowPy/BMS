import sqlite3
import os
from pathlib import Path
from contextlib import contextmanager
import threading

# SQLite database configuration
BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / 'db.sqlite3'

print(f"SQLite database path: {DB_PATH}")

# Thread-local storage for connections
_thread_local = threading.local()

@contextmanager
def get_db_connection():
    """Get a thread-safe database connection"""
    if not hasattr(_thread_local, 'connection'):
        _thread_local.connection = sqlite3.connect(str(DB_PATH), check_same_thread=False)
        _thread_local.connection.row_factory = sqlite3.Row
    conn = _thread_local.connection
    try:
        yield conn
    except Exception as e:
        conn.rollback()
        raise e

def get_cursor():
    """Get a cursor from the thread-safe connection"""
    if not hasattr(_thread_local, 'connection'):
        _thread_local.connection = sqlite3.connect(str(DB_PATH), check_same_thread=False)
        _thread_local.connection.row_factory = sqlite3.Row
    return _thread_local.connection.cursor()

# Create module-level cursor wrapper for backward compatibility
class CursorWrapper:
    def execute(self, sql, params=None):
        cursor = get_cursor()
        if params:
            return cursor.execute(sql, params)
        return cursor.execute(sql)
    
    def fetchone(self):
        cursor = get_cursor()
        return cursor.fetchone()
    
    def fetchall(self):
        cursor = get_cursor()
        return cursor.fetchall()
    
    def commit(self):
        if hasattr(_thread_local, 'connection'):
            _thread_local.connection.commit()

class ConnectionWrapper:
    def commit(self):
        if hasattr(_thread_local, 'connection'):
            _thread_local.connection.commit()
    
    def close(self):
        if hasattr(_thread_local, 'connection'):
            _thread_local.connection.close()
            delattr(_thread_local, 'connection')

conn = ConnectionWrapper()
cursor = CursorWrapper()

def convert(lst):
 res_dict = {}
 for i in range(0, len(lst), 2):
  res_dict[lst[i]] = lst[i + 1]
 return res_dict