import http.server
import socketserver
import json
import os
from data_provider import DataProvider

PORT = 8000
provider = DataProvider()

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Normalize the path to match properly
        path = self.path.split('?')[0].rstrip('/')
        if not path: # Handle / case
            path = '/'
            
        print(f"Request received: {self.path} (matched as: {path})")
        
        # Match our API route precisely
        if path == '/api/sales':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            data = provider.get_sales_data()
            self.wfile.write(json.dumps(data).encode('utf-8'))
        else:
            return super().do_GET()

if __name__ == "__main__":
    # TCPServer allows address reuse to avoid "Address already in use" errors on restart
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        print(f"Serving at port {PORT}")
        print(f"Data Source: {provider.config.get('DATA_SOURCE', 'csv')}")
        print(f"API Endpoint: http://localhost:{PORT}/api/sales")
        httpd.serve_forever()
