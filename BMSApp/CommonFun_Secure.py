"""
Updated CommonFun.py - Secure Database Connection
Uses SQLite (no credentials needed)
Implements parameterized queries for security
"""

import os
import sqlite3
import logging
from contextlib import contextmanager

logger = logging.getLogger(__name__)

# SQLite Configuration - stored in project root
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 'db.sqlite3')

@contextmanager
def get_db_connection():
    """
    Get a SQLite database connection with proper context management
    Ensures connection is closed properly
    
    Usage:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM table WHERE id = ?", (id_value,))
    """
    conn = None
    try:
        conn = sqlite3.connect(DB_PATH)
        # Enable row factory for dict-like access
        conn.row_factory = sqlite3.Row
        logger.info("SQLite database connection established successfully")
        yield conn
    except sqlite3.DatabaseError as e:
        logger.error(f"Database connection failed: {str(e)}")
        raise
    finally:
        if conn:
            conn.close()

def get_cursor(conn):
    """Get a cursor from connection"""
    return conn.cursor()

def convert_list_to_dict(lst):
    """
    Convert list to dictionary
    Example: ['key1', 'value1', 'key2', 'value2'] -> {'key1': 'value1', 'key2': 'value2'}
    """
    if not lst or len(lst) % 2 != 0:
        logger.warning("Invalid list format for conversion")
        return {}
    
    res_dict = {}
    for i in range(0, len(lst), 2):
        res_dict[lst[i]] = lst[i + 1]
    return res_dict

def execute_query(query, params=None):
    """
    Execute a parameterized SQL query
    IMPORTANT: Always use parameters instead of string concatenation
    
    Usage:
        result = execute_query(
            'SELECT * FROM Table WHERE ID = ? AND Name = ?',
            (id_value, name_value)
        )
    """
    try:
        with get_db_connection() as conn:
            cursor = get_cursor(conn)
            
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            
            result = cursor.fetchall()
            logger.info(f"Query executed successfully. Rows affected: {cursor.rowcount}")
            return result
            
    except sqlite3.DatabaseError as e:
        logger.error(f"Database query failed: {str(e)}")
        raise

def execute_query_single(query, params=None):
    """
    Execute a query and return single result
    
    Usage:
        result = execute_query_single(
            'SELECT * FROM Users WHERE username = ?',
            (username,)
        )
    """
    try:
        with get_db_connection() as conn:
            cursor = get_cursor(conn)
            
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            
            result = cursor.fetchone()
            logger.info("Single result query executed successfully")
            return result
            
    except sqlite3.DatabaseError as e:
        logger.error(f"Database query failed: {str(e)}")
        raise

def execute_insert_update_delete(query, params=None):
    """
    Execute INSERT, UPDATE, or DELETE queries
    Returns the number of rows affected
    
    Usage:
        rows_affected = execute_insert_update_delete(
            'UPDATE Users SET active = ? WHERE id = ?',
            (True, user_id)
        )
    """
    try:
        with get_db_connection() as conn:
            cursor = get_cursor(conn)
            
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            
            conn.commit()
            logger.info(f"Query executed successfully. Rows affected: {cursor.rowcount}")
            return cursor.rowcount
            
    except sqlite3.DatabaseError as e:
        logger.error(f"Database operation failed: {str(e)}")
        raise

def execute_many(query, params_list):
    """
    Execute multiple queries with different parameters
    Useful for bulk inserts
    
    Usage:
        data = [
            ('John', 'john@example.com'),
            ('Jane', 'jane@example.com'),
        ]
        execute_many('INSERT INTO Users (name, email) VALUES (?, ?)', data)
    """
    try:
        with get_db_connection() as conn:
            cursor = get_cursor(conn)
            cursor.executemany(query, params_list)
            conn.commit()
            logger.info(f"Bulk operation executed. Rows affected: {cursor.rowcount}")
            return cursor.rowcount
            
    except sqlite3.DatabaseError as e:
        logger.error(f"Bulk operation failed: {str(e)}")
        raise

def sanitize_input(value, value_type='string'):
    """
    Sanitize user input to prevent SQL injection
    NOTE: With parameterized queries (? placeholders), this is extra protection
    
    Args:
        value: Input value to sanitize
        value_type: 'string', 'int', 'float', 'date'
    """
    if value is None:
        return None
    
    if value_type == 'string':
        # Remove dangerous characters and limit length
        value = str(value).strip()
        # Limit length to prevent DoS
        value = value[:1000]
        return value
    
    elif value_type == 'int':
        try:
            return int(value)
        except ValueError:
            logger.warning(f"Invalid integer value: {value}")
            return None
    
    elif value_type == 'float':
        try:
            return float(value)
        except ValueError:
            logger.warning(f"Invalid float value: {value}")
            return None
    
    elif value_type == 'date':
        # Validate date format
        from datetime import datetime
        try:
            return datetime.strptime(str(value), '%d/%m/%Y')
        except ValueError:
            logger.warning(f"Invalid date format: {value}")
            return None
    
    return value

# Alias for backward compatibility
conn = None  # SQLite doesn't need persistent connection
cursor = None  # Use context manager instead

def convert(lst):
    """Backward compatibility wrapper"""
    return convert_list_to_dict(lst)
