import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CSV_PATH = path.join(process.cwd(), 'data/sales_data.csv');

export async function GET() {
  const dataSource = process.env.DATA_SOURCE || 'csv';

  try {
    if (dataSource === 'supabase' && process.env.SUPABASE_URL) {
      return await fetchFromSupabase();
    } else {
      return await readFromCSV();
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

async function fetchFromSupabase() {
  const supabaseUrl = process.env.SUPABASE_URL.replace(/\/$/, '');
  const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY;
  const url = `${supabaseUrl}/rest/v1/sales_data?select=*`;

  const response = await fetch(url, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Supabase Error: ${errorText}`);
  }

  const data = await response.json();
  return NextResponse.json(data.map(sanitizeRow));
}

async function readFromCSV() {
  if (!fs.existsSync(CSV_PATH)) {
    return NextResponse.json({ error: 'CSV data file not found' }, { status: 404 });
  }

  const fileContent = fs.readFileSync(CSV_PATH, 'utf-8');
  const rows = fileContent.split('\n').filter(row => row.trim() !== '');
  const headers = rows[0].split(',').map(h => h.trim());
  
  const data = rows.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return sanitizeRow(row);
  });

  return NextResponse.json(data);
}

function sanitizeRow(row) {
  const numericFields = ['orders', 'revenue', 'cost', 'visitors', 'customers'];
  const sanitized = { ...row };
  
  numericFields.forEach(field => {
    if (sanitized[field] !== undefined && sanitized[field] !== null) {
      const val = String(sanitized[field]);
      sanitized[field] = val.includes('.') ? parseFloat(val) : parseInt(val, 10);
      if (isNaN(sanitized[field])) sanitized[field] = 0;
    }
  });

  return sanitized;
}
