import requests
from bs4 import BeautifulSoup
from html import escape
import json

r = requests.get("https://t.me/s/vectnica", timeout=10)
r.raise_for_status()

soup = BeautifulSoup(r.text, "html.parser")
posts = soup.select(".tgme_widget_message")[-4:]



print()