from django.http import HttpResponse
from django.shortcuts import render
from django.http import HttpResponse
import json
from django.http import JsonResponse
import numpy as np
from functools import reduce
from .CommonFun import convert, get_cursor, get_db_connection
import hashlib

def ensure_user_table():
    """Create user table if it doesn't exist"""
    try:
        cursor = get_cursor()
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
        result = cursor.fetchone()
        if result[0] == 0:
            # Insert demo user
            cursor.execute('''
            INSERT INTO BMSApp_user (username, password, usertype, company, branch, created_date, fyear)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', ('Demo', 'Demo_1', 'Admin', 'ButterBun', 'POL', '19/12/2025', '2025'))
            print("✓ Demo user created")
    except Exception as e:
        print(f"Table initialization error: {e}")

def LogIn(request):
    # Ensure user table exists
    ensure_user_table()
    
    if(request.method == "GET"):
     ListVal = request.GET.get('JsonText')
     ArrayList = json.loads(ListVal)
     print(ArrayList)
     SplitList = list(map(lambda x: x.split(' : '), ArrayList))
     DicList = reduce(lambda x, y: x + y, SplitList)
     Single_List = convert(DicList)
     def get_key(val):
      for key, value in Single_List.items():
       if val == key:
        return value
     UserType = get_key('UserType')
     UserName = get_key('UserName')
     Password = get_key('Password')
     CompanyName = get_key('CompanyName')
     Branch = get_key('Branch')
     print(UserType,UserName,Password,CompanyName,Branch)
     
     # SQLite query instead of stored procedure
     sql = '''
     SELECT * FROM BMSApp_user 
     WHERE username = ? AND password = ? AND usertype = ? AND company = ? AND branch = ?
     '''
     Params = (UserName, Password, UserType, CompanyName, Branch)
     
     try:
         cursor = get_cursor()
         cursor.execute(sql, Params)
         result = cursor.fetchone()
         print(result)
         
         if result:
             # Convert Row object to dictionary
             result_dict = dict(result) if result else None
             return JsonResponse({
                 'status': 'success', 
                 'message': 'Login successful',
                 'user': result_dict
             })
         else:
             return JsonResponse({'status': 'error', 'message': 'Invalid credentials'})
     except Exception as e:
         print(f"Login error: {e}")
         return JsonResponse({'status': 'error', 'message': str(e)})

