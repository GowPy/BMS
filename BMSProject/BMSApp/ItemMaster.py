from django.http import HttpResponse
import json

import pandas as pd
import datetime

from functools import reduce
from .CommonFun import convert,conn,cursor

def Save_ItemMaster(request):
    if(request.method == "GET"):
     ListVal = request.GET.get('JsonText')
     ArrayList = json.loads(ListVal)
     SplitList = list(map(lambda x: x.split(' : '), ArrayList))
     DicList = reduce(lambda x, y: x + y, SplitList)
     Single_List = convert(DicList)
     def get_key(val):
      for key, value in Single_List.items():
       if val == key:
        return value
     Item_Name = get_key('Item_Name')
     Item_Qty = get_key('Item_Qty')
     Item_Price = get_key('Item_Price')
     Item_UOM = get_key('Item_UOM')
     Item_GST = get_key('Item_GST')
     CompanyName = get_key('CompanyName')
     Branch = get_key('Branch')
     CreatedBy = get_key('CreatedBy')
     CreatedDate = datetime.datetime.today().strftime('%d/%m/%Y')
     Fyear = CreatedDate.split("/")[2]
     sql = 'execute [Use_BMS_ItemMaster] @ItemName=?,@ItemQuantity=?,@ItemUOM=?,@ItemPrice=?,@ItemGst=?,@CompanyName=?,@Branch=?,@ModifiedDate=?,@ModifiedBy=?,@CreatedBy=?,@CreatedDate=?,@Fyear=?'
     Params = (Item_Name,Item_Qty,Item_UOM,Item_Price,Item_GST,CompanyName,Branch,"","",CreatedBy,CreatedDate,Fyear)
     print("Params = ",Params)
     cursor.execute(sql,Params)
     result = cursor.fetchone()
     print(result,"Result")
     conn.commit()
     return HttpResponse(result)

def GetItemMaster(request):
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
  print(SearchData, CompanyName,Branch)
  Sql = "Exec [dbo].[Use_GetItemMaster] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)

# def GetData(request):
#  if (request.method == "GET"):
#   ListVal = request.GET.get('JsonText')
#   ArrayList = json.loads(ListVal)
#   SplitList = list(map(lambda x: x.split(' : '), ArrayList))
#   DicList = reduce(lambda x, y: x + y, SplitList)
#   Single_List = convert(DicList)
#
#   def get_key(val):
#    for key, value in Single_List.items():
#     if val == key:
#      return value
#
#   SearchData = get_key('SearchData')
#   Mode = get_key('Mode')
#   print(SearchData,Mode)
#   Sql = "Exec [dbo].[Use_DrinkSnack_UOM] @SearchData =" + "'" + SearchData + "',@Mode =" + "'" + Mode + "'"
#   df = pd.read_sql_query(Sql, conn)
#   result = pd.DataFrame(df)
#   print(result)
#   DicRes = result.to_dict(orient='records')
#   my_list = list()
#   if (Mode == 'Drink' or Mode == 'Snack' or Mode == 'Item'):
#    for i in range(len(DicRes)):
#     Val = ((DicRes[i].pop('uom')))
#     my_list.append({Val})
#     print(my_list)
#   elif (Mode == 'Drink_Name' or Mode == 'Snack_Name' or Mode == 'Item_Name'):
#    for i in range(len(DicRes)):
#     Val = ((DicRes[i].pop('item')))
#     my_list.append({Val})
#     print(my_list)
#   conn.commit()
#   return HttpResponse(my_list)