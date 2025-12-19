from reportlab.pdfgen import canvas
from django.http import HttpResponse
import json
import subprocess
import sys
import tempfile
import os
import pandas as pd
import datetime

from functools import reduce
from .CommonFun import convert,conn,cursor

def GetProduct(request):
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

    print(SearchData)
    Sql = "Exec [dbo].[Use_BMS_Product] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch +"'"
    df = pd.read_sql_query(Sql, conn)
    result = pd.DataFrame(df)
    print(result)
    DicRes = result.to_dict(orient='records')
    my_list = list()
    for i in range(len(DicRes)):
        Val = ((DicRes[i].pop('productname')))
        my_list.append({Val})
        print(my_list)
    # if (Mode == 'Drink' or Mode == 'Snack' or Mode == 'Item'):
    #     for i in range(len(DicRes)):
    #         Val = ((DicRes[i].pop('uom')))
    #         my_list.append({Val})
    #         print(my_list)
    # elif (Mode == 'Drink_Name' or Mode == 'Snack_Name' or Mode == 'Item_Name'):
    #     for i in range(len(DicRes)):
    #         Val = ((DicRes[i].pop('item')))
    #         my_list.append({Val})
    #         print(my_list)
    conn.commit()
    return HttpResponse(my_list)

def GetProductt(request):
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
  Sql = "Exec [dbo].[Use_BMS_GetProduct] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)

def GetProdPrice(request):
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
  Sql = "Exec [dbo].[Use_BMS_GetPrice] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)

def Save_Prod(request):
    if(request.method == "GET"):
     ListVal = request.GET.get('JsonText')
     ArrayList = json.loads(ListVal)
     result = ""
     for j in range(0, len(ArrayList)):
         print(j)
         SplitList = list(map(lambda x: x.split(' : '), ArrayList[j]))
         DicList = reduce(lambda x, y: x + y, SplitList)
         Single_List = convert(DicList)

         def get_key(val):
             for key, value in Single_List.items():
                 if val == key:
                     return value

         InvoiceNumber = get_key('InvoiceNumber')
         ProductName = get_key('ProductName')
         ProductQty = get_key('ProductQty')
         ProductUOM = get_key('ProductUOM')
         ProductGST = get_key('ProductGST')
         ProductPrice = get_key('ProductPrice')
         CreatedBy = get_key('CreatedBy')
         CreatedDate = datetime.datetime.today().strftime('%d/%m/%Y')
         ModifiedBy = get_key('ModifiedBy')
         ModifiedDate = CreatedDate
         CompanyName = get_key('CompanyName')
         Branch = get_key('Branch')
         Fyear = CreatedDate.split("/")[2]
         print(InvoiceNumber, ProductName, ProductQty, ProductUOM, ProductGST, ProductPrice, CreatedBy, CreatedDate,
               ModifiedBy, ModifiedDate, CompanyName, Branch, Fyear)
         sql = 'execute Use_BMS_Invoice @Invoice_Number=?,@Product_Name=?,@Product_Qty=?,@Product_UOM=?,@Product_GST=?,@Product_Price=?,@Created_By=?,@Created_Date=?,@Modified_By=?,@Modified_Date=?,@Company_Name=?,@Branch=?,@Fyear=?'
         Params = (InvoiceNumber, ProductName, ProductQty, ProductUOM, ProductGST, ProductPrice, CreatedBy, CreatedDate,
               ModifiedBy, ModifiedDate, CompanyName, Branch, Fyear)
         print(Params)
         cursor.execute(sql, Params)
         result = cursor.fetchone()
         print(result)
         conn.commit()

     return HttpResponse(result)

def GetInvNumber(request):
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

  SearchData = get_key('SearchData')
  CreatedDate = datetime.datetime.today().strftime('%d/%m/%Y')
  print(CreatedDate)
  Mode = CreatedDate.split("/")[2]

  print("Data = ",SearchData, Mode)
  sql = 'Execute Use_BMS_InvoiceNo @SearchData=?,@Mode=?'
  params = (SearchData, Mode)
  cursor.execute(sql, params)
  result = cursor.fetchone()
  print(result)
  conn.commit()
  return HttpResponse(result)

def GetInvTable(request):
 if (request.method == "GET"):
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

  SearchData = get_key('SearchData')
  CompanyName = get_key('CompanyName')
  Branch = get_key('Branch')
  Mode = get_key('Mode')
  print(SearchData,CompanyName,Branch,Mode)
  Sql = "Exec [dbo].[Use_Get_InvTable] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "',@Mode ="+"'"+ Mode +"'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)

def GetInvReport(request):
 if (request.method == "GET"):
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

  SearchData = get_key('SearchData')
  CompanyName = get_key('CompanyName')
  Branch = get_key('Branch')
  Mode = get_key('Mode')
  print(SearchData,CompanyName,Branch,Mode)
  Sql = "Exec [dbo].[Use_BMS_Report] @CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "',@Mode ="+"'"+ Mode +"'"
  df = pd.read_sql_query(Sql,conn)
  result = pd.DataFrame(df)
  DicRes = result.to_dict(orient='records')
  print(result.to_dict(orient='records'))
  conn.commit()
  return HttpResponse(DicRes)

def Open_Pdf(request):
    if (request.method == "GET"):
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

        SearchData = get_key('SearchData')
        CompanyName = get_key('CompanyName')
        Branch = get_key('Branch')
        Mode = get_key('Mode')
        print(SearchData, CompanyName, Branch, Mode)
        Sql = "Exec [dbo].[Use_Get_InvTable] @SearchData =" + "'" + SearchData + "',@CompanyName =" + "'" + CompanyName + "',@Branch =" + "'" + Branch + "',@Mode =" + "'" + Mode + "'"
        df = pd.read_sql_query(Sql, conn)
        result = pd.DataFrame(df)
        DicRes = result.to_dict(orient='records')
        print(len(DicRes))
        conn.commit()
        PAGE_SIZE = (216, 1000)
        # for j in range(0,len(DicRes)):
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix=f"{DicRes[0]['invoice_number']}.pdf")
        pdf_path = tmp.name
        tmp.close()
        fileName = f"{DicRes[0]['invoice_number']}.pdf"
        c = canvas.Canvas(pdf_path, pagesize=PAGE_SIZE)

        c.drawString(90, 930, f"{DicRes[0]['companyname']}")
        # Set font and draw text
        c.setFont("Helvetica", 8)
        c.drawString(10, 910, "Product")
        c.drawString(110, 910, "Qty")
        c.drawString(150, 910, "UOM")
        c.drawString(190, 910, "Price")
        y = 880
        price = 0
        for row in DicRes:
            price += float(f"{row['productprice']}")
            c.drawString(10, y, f"{row['productname']}")
            c.drawString(110, y, f"{row['productqty']}")
            c.drawString(150, y, f"{row['productuom']}")
            c.drawString(190, y, f"{row['productprice']}")
            y -= 20
        c.setFont("Helvetica-Bold", 12)
        print(price)
        c.drawString(185, y - 20, str(price))
        c.setFont("Helvetica", 10)
        c.drawString(50, y-40,"Thanks For Coming,Visit Again!")
        # Save the PDF
        c.save()

        if sys.platform.startswith("win"):
            os.startfile(pdf_path)
        elif sys.platform == "darwin":
            subprocess.call(["open", pdf_path])
        else:
            subprocess.call(["xdg-open", pdf_path])