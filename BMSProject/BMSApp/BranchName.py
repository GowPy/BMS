
from django.http import HttpResponse
import json

import pandas as pd
import datetime

from functools import reduce
from .CommonFun import convert,conn,cursor

def GetBranch(request):
 if (request.method == "GET"):
  ListVal = request.GET.get('JsonText')
  ArrayList = json.loads(ListVal)
  SplitList = list(map(lambda x: x.split(' : '), ArrayList))
  DicList = reduce(lambda x, y: x + y, SplitList)
  Single_List = convert(DicList)

  def get_key(val):
   for key, value in Single_List.items():
    if val == key:
     return value

  SearchData = get_key('SearchData')
  if(SearchData == ""):
    SearchData = "Null"

  Mode = get_key('Mode')
  print("Data =",SearchData,Mode)
  Sql = "Exec [dbo].[use_BMS_Branch] @SearchData =" + "'" + SearchData + "',@Mode =" + "'" + Mode + "'"
  df = pd.read_sql_query(Sql, conn)
  result = pd.DataFrame(df)
  print(result)
  DicRes = result.to_dict(orient='records')
  my_list = list()
  if (Mode == 'CompanyName'):
   for i in range(len(DicRes)):
    Val = ((DicRes[i].pop('CompanyName')))
    my_list.append({Val})
    print(my_list)
  elif (Mode == 'Branch'):
   for i in range(len(DicRes)):
    Val = ((DicRes[i].pop('Branch')))
    my_list.append({Val})
    print(my_list)
  conn.commit()
  return HttpResponse(my_list)

def GetDashboard(request):
 if (request.method == "GET"):
  ListVal = request.GET.get('JsonText')
  ArrayList = json.loads(ListVal)
  SplitList = list(map(lambda x: x.split(' : '), ArrayList))
  DicList = reduce(lambda x, y: x + y, SplitList)
  Single_List = convert(DicList)

  def get_key(val):
   for key, value in Single_List.items():
    if val == key:
     return value

  SearchData = get_key('SearchData')
  CompanyName = get_key('CompanyName')
  Branch = get_key('Branch')


  print("Data = ", SearchData, CompanyName,Branch)
  sql = 'Execute Use_BMS_DashBoard @SearchData=?,@CompanyName=?,@Branch=?'
  params = (SearchData,CompanyName,Branch)
  cursor.execute(sql, params)
  result = cursor.fetchone()
  print(result)
  conn.commit()
  return HttpResponse(result)