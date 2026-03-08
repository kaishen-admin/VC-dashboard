import csv
import os
import json
import urllib.request
import urllib.error

class DataProvider:
    def __init__(self):
        self.csv_path = 'data/sales_data.csv'
        self.config = self._load_env()
        
    def _load_env(self):
        env = {}
        if os.path.exists('.env'):
            with open('.env', 'r') as f:
                for line in f:
                    if '=' in line and not line.startswith('#'):
                        key, value = line.split('=', 1)
                        # Remove comments from value
                        value = value.split('#')[0].strip()
                        env[key.strip()] = value
        return env

    def get_sales_data(self):
        source = self.config.get('DATA_SOURCE', 'csv').lower()
        
        if source == 'supabase' and self.config.get('SUPABASE_URL'):
            return self._fetch_from_supabase()
        else:
            return self._read_from_csv()

    def _read_from_csv(self):
        data = []
        if os.path.exists(self.csv_path):
            with open(self.csv_path, mode='r', encoding='utf-8') as f:
                reader = csv.DictReader(f)
                for row in reader:
                    data.append(self._sanitize_row(row))
        return data

    def _fetch_from_supabase(self):
        url = f"{self.config.get('SUPABASE_URL').rstrip('/')}/rest/v1/sales_data?select=*"
        anon_key = self.config.get('SUPABASE_ANON_KEY') or self.config.get('SUPABASE_KEY')
        
        headers = {
            "apikey": anon_key,
            "Authorization": f"Bearer {anon_key}",
            "Content-Type": "application/json"
        }
        
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                raw_data = json.loads(response.read().decode('utf-8'))
                return [self._sanitize_row(row) for row in raw_data]
        except Exception as e:
            print(f"Supabase Error: {e}. Falling back to CSV.")
            return self._read_from_csv()

    def _sanitize_row(self, row):
        # Ensure numeric fields are correctly typed
        for key in ['orders', 'revenue', 'cost', 'visitors', 'customers']:
            if key in row and row[key] is not None:
                try:
                    val = str(row[key])
                    row[key] = float(val) if '.' in val else int(val)
                except ValueError:
                    pass
        return row
