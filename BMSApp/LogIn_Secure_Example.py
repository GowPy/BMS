"""
Example: Secure LogIn.py with SQL Injection Prevention
Updated for SQLite Database
Replace your current LogIn.py with this pattern
"""

from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
import json
import logging
from functools import reduce

from .CommonFun_Secure import (
    execute_query_single,
    convert_list_to_dict,
    sanitize_input
)

logger = logging.getLogger(__name__)

def LogIn(request):
    """
    Secure login handler using parameterized queries with SQLite
    """
    if request.method == "GET":
        try:
            # Get and validate input
            json_text = request.GET.get('JsonText', '')
            if not json_text:
                return JsonResponse({'error': 'No data provided'}, status=400)
            
            # Parse JSON safely
            try:
                array_list = json.loads(json_text)
            except json.JSONDecodeError:
                logger.warning(f"Invalid JSON received: {json_text}")
                return JsonResponse({'error': 'Invalid JSON format'}, status=400)
            
            # Convert to dictionary
            split_list = list(map(lambda x: x.split(' : '), array_list))
            dic_list = reduce(lambda x, y: x + y, split_list)
            single_list = convert_list_to_dict(dic_list)
            
            # Extract and sanitize inputs
            user_name = sanitize_input(single_list.get('UserName'), 'string')
            password = sanitize_input(single_list.get('Password'), 'string')
            user_type = sanitize_input(single_list.get('UserType'), 'string')
            company_name = sanitize_input(single_list.get('CompanyName'), 'string')
            branch = sanitize_input(single_list.get('Branch'), 'string')
            
            # Validate required fields
            if not all([user_name, password, user_type, company_name, branch]):
                logger.warning("Missing required fields for login")
                return JsonResponse({'error': 'Missing required fields'}, status=400)
            
            # Execute parameterized query with SQLite (SECURE!)
            # NOTE: For SQLite, use ? placeholders
            sql = '''
                SELECT * FROM users 
                WHERE username = ? AND password = ? AND user_type = ? 
                AND company_name = ? AND branch = ?
            '''
            
            result = execute_query_single(
                sql,
                (user_name, password, user_type, company_name, branch)
            )
            
            logger.info(f"Login attempt for user: {user_name}")
            
            if result:
                # Convert SQLite row to dict
                result_dict = dict(result) if hasattr(result, 'keys') else result
                logger.info(f"Login successful for user: {user_name}")
                return JsonResponse({'success': True, 'data': result_dict})
            else:
                logger.warning(f"Login failed for user: {user_name}")
                return JsonResponse({'error': 'Invalid credentials'}, status=401)
        
        except Exception as e:
            logger.error(f"Login error: {str(e)}")
            return JsonResponse({'error': 'An error occurred'}, status=500)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)
