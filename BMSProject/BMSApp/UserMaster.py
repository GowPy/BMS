
from django.http import HttpResponse
import json

import pandas as pd
import datetime

from functools import reduce
from .CommonFun import convert,conn,cursor

def SaveUserDtls(request):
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


        UserName = get_key('UserName')
        Password = get_key('Password')
        CompanyName = get_key('CompanyName')
        Branch = get_key('Branch')
        UserType = ''
        CreatedBy = get_key('AdminUserName')
        CreatedDate = datetime.datetime.today().strftime('%d/%m/%Y')
        Fyear = CreatedDate.split("/")[2]
        sql = 'execute [Use_BMS_UserMaster] @UserName=?,@Password=?,@UserType=?,@CompanyName=?,@Branch=?,@CreatedBy=?,@CreatedDate=?,@Fyear=?'
        Params = (UserName,  Password,  UserType,CompanyName, Branch,CreatedBy, CreatedDate,Fyear)
        print(Params)
        cursor.execute(sql, Params)
        result = cursor.fetchone()
        print(result)
        conn.commit()
        return HttpResponse(result)

def GetUserMaster(request):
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

  UserName = get_key('UserName')
  Password = get_key('Password')
  Mode = get_key('Mode')
  CompanyName = get_key('CompanyName')
  Branch = get_key('Branch')
  print(UserName,Password,Mode,CompanyName,Branch)
  # Params = (SearchData)
  Sql = "Exec [dbo].[Use_BMS_UserControl] @UserName =" + "'" + UserName + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "',@Password =" + "'" + Password + "',@Mode =" + "'" + Mode + "'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)