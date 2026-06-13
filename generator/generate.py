import csv
import random
import os
import sys

NUM_ROWS = 100


COLUMNS = ["product", "category", "price", "quantity"]

def generate_row():

    return {
        "product": random.choice(["Laptop", "Phone", "Headphones", "Keyboard", "Monitor"]),
        "category": random.choice(["Electronics", "Accessories", "Office"]),
        "price": round(random.uniform(499.9, 2499.9), 2),
        "quantity": random.randint(1, 100),
    }

OUTPUT_DIR = sys.argv[1] if len(sys.argv) > 1 else "/data"
OUTPUT_FILE = os.path.join(OUTPUT_DIR, "data.csv")

os.makedirs(OUTPUT_DIR, exist_ok=True)

rows = [generate_row() for _ in range(NUM_ROWS)]

with open(OUTPUT_FILE, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=COLUMNS)
    writer.writeheader()
    writer.writerows(rows)

