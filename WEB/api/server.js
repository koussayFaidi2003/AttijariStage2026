// =============================================
// SUPERVISION_RESEAU — Backend API Server
// =============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sql = require('mssql');

const app = express();
app.use(cors());
app.use(express.json());

// ── DB Config ─────────────────────────────────────────────
// IMPORTANT: Pour les instances nommées (ex: localhost\SQLEXPRESS),
// il faut séparer le serveur et l'instance dans deux champs distincts.
// Le service "SQL Server Browser" doit être démarré sur votre machine.
const useWindowsAuth = process.env.DB_WINDOWS_AUTH !== 'false';

const dbConfig = {
  server: process.env.DB_SERVER || 'localhost',
  port: parseInt(process.env.DB_PORT || '1433'),
  database: process.env.DB_DATABASE || 'SUPERVISION_RESEAU',
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

if (useWindowsAuth) {
  // Windows Authentication (Trusted Connection via SSPI)
  dbConfig.options.trustedConnection = true;
} else {
  dbConfig.user = process.env.DB_USER;
  dbConfig.password = process.env.DB_PASSWORD;
}

// ── Pool Connection ───────────────────────────────────────
let pool;
async function getPool() {
  if (!pool) {
    try {
      pool = await sql.connect(dbConfig);
      console.log('✅ Connected to SQL Server:', process.env.DB_DATABASE);
    } catch (err) {
      pool = null;
      throw err;
    }
  }
  return pool;
}

// ── Helper ────────────────────────────────────────────────
function safeVal(val, decimals = 1) {
  if (val === null || val === undefined) return null;
  const n = parseFloat(val);
  return isNaN(n) ? null : parseFloat(n.toFixed(decimals));
}

// ─────────────────────────────────────────────────────────
// GET /api/kpis
// Returns KPI summary for Executive Cockpit
// ─────────────────────────────────────────────────────────
app.get('/api/kpis', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        (SELECT COUNT(*) FROM DIM_DEVICE)    AS total_devices,
        (SELECT COUNT(*) FROM DIM_INTERFACE) AS total_interfaces,
        (SELECT COUNT(*) FROM DIM_VPN)       AS total_vpn_tunnels,
        (SELECT COUNT(*) FROM DIM_NEIGHBOR)  AS total_neighbors,
        (SELECT COUNT(*) FROM DIM_ROUTE)     AS total_routes,

        (SELECT TOP 1 AVG(cpu_percent)
         FROM FACT_NETWORK_MONITORING
         WHERE cpu_percent IS NOT NULL
         GROUP BY date_key, time_key
         ORDER BY date_key DESC, time_key DESC)    AS avg_cpu,

        (SELECT TOP 1 AVG(memory_percent)
         FROM FACT_NETWORK_MONITORING
         WHERE memory_percent IS NOT NULL
         GROUP BY date_key, time_key
         ORDER BY date_key DESC, time_key DESC)    AS avg_ram,

        (SELECT TOP 1 SUM(active_sessions)
         FROM FACT_NETWORK_MONITORING
         WHERE active_sessions IS NOT NULL
         GROUP BY date_key, time_key
         ORDER BY date_key DESC, time_key DESC)    AS total_active_sessions,

        (SELECT TOP 1 AVG(packet_loss_percent)
         FROM FACT_NETWORK_MONITORING
         WHERE packet_loss_percent IS NOT NULL
         GROUP BY date_key, time_key
         ORDER BY date_key DESC, time_key DESC)    AS avg_packet_loss
    `);

    const row = result.recordset[0];

    const kpis = [
      {
        id: 'devices',
        label: 'Total Network Devices',
        value: row.total_devices ?? 0,
        suffix: 'Devices',
        trend: 'up', trendValue: 'Live', color: 'blue', icon: 'network',
      },
      {
        id: 'interfaces',
        label: 'Monitored Interfaces',
        value: row.total_interfaces ?? 0,
        suffix: 'Interfaces',
        trend: 'up', trendValue: 'Active', color: 'cyan', icon: 'activity',
      },
      {
        id: 'vpn',
        label: 'IPsec VPN Tunnels',
        value: row.total_vpn_tunnels ?? 0,
        suffix: 'Tunnels',
        trend: 'up', trendValue: 'Up', color: 'green', icon: 'lock',
      },
      {
        id: 'ospf',
        label: 'OSPF Neighbors',
        value: row.total_neighbors ?? 0,
        suffix: 'Neighbors',
        trend: 'up', trendValue: 'Stable', color: 'purple', icon: 'network',
      },
      {
        id: 'cpu',
        label: 'Avg CPU Usage',
        value: safeVal(row.avg_cpu) ?? 0,
        suffix: '%',
        trend: (safeVal(row.avg_cpu) ?? 0) > 80 ? 'down' : 'up',
        trendValue: (safeVal(row.avg_cpu) ?? 0) > 80 ? 'High' : 'Normal',
        color: (safeVal(row.avg_cpu) ?? 0) > 80 ? 'red' : 'blue', icon: 'activity',
      },
      {
        id: 'ram',
        label: 'Avg Memory Usage',
        value: safeVal(row.avg_ram) ?? 0,
        suffix: '%',
        trend: (safeVal(row.avg_ram) ?? 0) > 85 ? 'down' : 'up',
        trendValue: (safeVal(row.avg_ram) ?? 0) > 85 ? 'High' : 'Normal',
        color: (safeVal(row.avg_ram) ?? 0) > 85 ? 'orange' : 'green', icon: 'server',
      },
      {
        id: 'sessions',
        label: 'Active Sessions',
        value: row.total_active_sessions ?? 0,
        suffix: 'Sessions',
        trend: 'up', trendValue: 'Live', color: 'cyan', icon: 'activity',
      },
      {
        id: 'packet_loss',
        label: 'Avg Packet Loss',
        value: safeVal(row.avg_packet_loss) ?? 0,
        suffix: '%',
        trend: (safeVal(row.avg_packet_loss) ?? 0) > 1 ? 'down' : 'up',
        trendValue: (safeVal(row.avg_packet_loss) ?? 0) > 1 ? 'Degraded' : 'Healthy',
        color: (safeVal(row.avg_packet_loss) ?? 0) > 1 ? 'red' : 'green', icon: 'shield',
      },
    ];

    res.json({ success: true, data: kpis });
  } catch (err) {
    console.error('❌ /api/kpis error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/alerts
// Returns latest anomaly events
// ─────────────────────────────────────────────────────────
app.get('/api/alerts', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT TOP 10
        f.monitoring_key,
        d.device_name,
        d.ip_address,
        e.event_type,
        e.severity,
        e.description   AS event_description,
        s.status_label,
        s.status_category,
        f.cpu_percent,
        f.memory_percent,
        f.packet_loss_percent,
        f.active_sessions,
        dt.full_date,
        tm.full_time
      FROM FACT_NETWORK_MONITORING f
      INNER JOIN DIM_DEVICE   d  ON f.device_key  = d.device_key
      LEFT  JOIN DIM_EVENT    e  ON f.event_key   = e.event_key
      LEFT  JOIN DIM_STATUS   s  ON f.status_key  = s.status_key
      INNER JOIN DIM_DATE     dt ON f.date_key    = dt.date_key
      INNER JOIN DIM_TIME     tm ON f.time_key    = tm.time_key
      WHERE e.severity IN ('critical', 'high', 'warning')
      ORDER BY dt.date_key DESC, tm.time_key DESC
    `);
    res.json({ success: true, data: result.recordset });
  } catch (err) {
    console.error('❌ /api/alerts error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/telemetry
// Returns throughput over time for area chart
// ─────────────────────────────────────────────────────────
app.get('/api/telemetry', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        d.device_name,
        CONVERT(varchar(10), dt.full_date, 23) AS date_label,
        tm.heure,
        ROUND(SUM(f.rx_bytes + f.tx_bytes) / 1048576.0, 2) AS throughput_mbps
      FROM FACT_NETWORK_MONITORING f
      INNER JOIN DIM_DEVICE d ON f.device_key = d.device_key
      INNER JOIN DIM_DATE  dt ON f.date_key   = dt.date_key
      INNER JOIN DIM_TIME  tm ON f.time_key   = tm.time_key
      WHERE f.rx_bytes IS NOT NULL AND f.tx_bytes IS NOT NULL
      GROUP BY d.device_name, dt.full_date, tm.heure,
               CONVERT(varchar(10), dt.full_date, 23)
      ORDER BY dt.full_date ASC, tm.heure ASC
    `);
    res.json({ success: true, data: result.recordset });
  } catch (err) {
    console.error('❌ /api/telemetry error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/devices
// Returns all devices with their latest metrics
// ─────────────────────────────────────────────────────────
app.get('/api/devices', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        d.device_key,
        d.device_name,
        d.ip_address,
        d.sys_name,
        d.location,
        ISNULL(f.cpu_percent, 0)         AS cpu_percent,
        ISNULL(f.memory_percent, 0)      AS memory_percent,
        ISNULL(f.active_sessions, 0)     AS active_sessions,
        ISNULL(f.packet_loss_percent, 0) AS packet_loss_percent,
        s.status_label,
        s.status_category
      FROM DIM_DEVICE d
      OUTER APPLY (
        SELECT TOP 1
          fn.cpu_percent,
          fn.memory_percent,
          fn.active_sessions,
          fn.packet_loss_percent,
          fn.status_key
        FROM FACT_NETWORK_MONITORING fn
        WHERE fn.device_key = d.device_key
        ORDER BY fn.date_key DESC, fn.time_key DESC
      ) f
      LEFT JOIN DIM_STATUS s ON f.status_key = s.status_key
    `);
    res.json({ success: true, data: result.recordset });
  } catch (err) {
    console.error('❌ /api/devices error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/summary
// Returns the 6 metric cards for Command Center header
// ─────────────────────────────────────────────────────────
app.get('/api/summary', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        (SELECT COUNT(*) FROM DIM_DEVICE)       AS total_devices,
        (SELECT COUNT(*) FROM DIM_INTERFACE)    AS total_interfaces,
        (SELECT COUNT(*) FROM DIM_VPN)          AS total_vpn,
        (SELECT COUNT(*) FROM DIM_NEIGHBOR)     AS total_ospf,
        (SELECT COUNT(*) FROM DIM_ROUTE)        AS total_routes,
        -- Interfaces with oper_status_code = 1 means UP
        (SELECT COUNT(*) FROM FACT_NETWORK_MONITORING
         WHERE oper_status_code = 1)            AS interfaces_up,
        -- Count distinct events by severity
        (SELECT COUNT(*) FROM DIM_EVENT WHERE severity = 'critical') AS critical_events,
        (SELECT COUNT(*) FROM DIM_EVENT WHERE severity IN ('warning','high')) AS warning_events
    `);
    res.json({ success: true, data: result.recordset[0] });
  } catch (err) {
    console.error('❌ /api/summary error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/interfaces
// Returns interface telemetry for the DataTable
// ─────────────────────────────────────────────────────────
app.get('/api/interfaces', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        i.interface_key,
        i.interface_name,
        i.interface_index,
        d.device_name,
        d.ip_address,
        s.status_label,
        s.status_category,
        -- Latest metrics via OUTER APPLY
        ISNULL(f.rx_bytes, 0)          AS rx_bytes,
        ISNULL(f.tx_bytes, 0)          AS tx_bytes,
        ISNULL(f.rx_errors, 0)         AS rx_errors,
        ISNULL(f.tx_errors, 0)         AS tx_errors,
        ISNULL(f.rx_discards, 0)       AS rx_discards,
        ISNULL(f.tx_discards, 0)       AS tx_discards,
        ISNULL(f.speed_bps, 0)         AS speed_bps,
        ISNULL(f.mtu, 0)               AS mtu,
        f.admin_status_code,
        f.oper_status_code,
        f.interface_type
      FROM DIM_INTERFACE i
      INNER JOIN DIM_DEVICE d ON i.device_key = d.device_key
      OUTER APPLY (
        SELECT TOP 1
          fn.rx_bytes, fn.tx_bytes,
          fn.rx_errors, fn.tx_errors,
          fn.rx_discards, fn.tx_discards,
          fn.speed_bps, fn.mtu,
          fn.admin_status_code, fn.oper_status_code,
          fn.interface_type, fn.status_key
        FROM FACT_NETWORK_MONITORING fn
        WHERE fn.interface_key = i.interface_key
        ORDER BY fn.date_key DESC, fn.time_key DESC
      ) f
      LEFT JOIN DIM_STATUS s ON f.status_key = s.status_key
      ORDER BY d.device_name, i.interface_name
    `);

    // Format bytes to human-readable
    function fmtBytes(b) {
      if (!b || b === 0) return '0 B/s';
      if (b > 1073741824) return (b / 1073741824).toFixed(2) + ' Gbps';
      if (b > 1048576) return (b / 1048576).toFixed(2) + ' Mbps';
      if (b > 1024) return (b / 1024).toFixed(2) + ' Kbps';
      return b + ' bps';
    }

    const rows = result.recordset.map(r => ({
      interface_key: r.interface_key,
      device: r.device_name,
      ip_address: r.ip_address,
      name: r.interface_name || `ifIndex ${r.interface_index}`,
      alias: r.interface_name || '—',
      status: r.status_category || (r.oper_status_code === 1 ? 'healthy' : 'critical'),
      operStatus: r.oper_status_code === 1 ? 'UP' : (r.oper_status_code === 2 ? 'DOWN' : 'UNKNOWN'),
      adminStatus: r.admin_status_code === 1 ? 'UP' : 'DOWN',
      speed: fmtBytes(r.speed_bps),
      inTraffic: fmtBytes(r.rx_bytes),
      outTraffic: fmtBytes(r.tx_bytes),
      inErrors: r.rx_errors || 0,
      inDiscards: r.rx_discards || 0,
      txErrors: r.tx_errors || 0,
      mtu: r.mtu || '—',
    }));

    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('❌ /api/interfaces error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/vpn
// Returns VPN tunnel list for the DataTable
// ─────────────────────────────────────────────────────────
app.get('/api/vpn', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT
        v.vpn_key,
        v.tunnel_index,
        v.phase1_name,
        v.phase2_name,
        v.remote_gateway,
        v.local_gateway,
        v.vdom,
        s.status_label,
        s.status_category,
        ISNULL(f.rx_bytes, 0)               AS rx_bytes,
        ISNULL(f.tx_bytes, 0)               AS tx_bytes,
        ISNULL(f.response_time_ms, 0)       AS latency,
        ISNULL(f.packet_loss_percent, 0)    AS packet_loss
      FROM DIM_VPN v
      OUTER APPLY (
        SELECT TOP 1
          fn.rx_bytes, fn.tx_bytes,
          fn.response_time_ms, fn.packet_loss_percent,
          fn.status_key
        FROM FACT_NETWORK_MONITORING fn
        WHERE fn.vpn_key = v.vpn_key
        ORDER BY fn.date_key DESC, fn.time_key DESC
      ) f
      LEFT JOIN DIM_STATUS s ON f.status_key = s.status_key
      ORDER BY v.phase1_name
    `);

    function fmtBytes(b) {
      if (!b || b === 0) return '0 B/s';
      if (b > 1048576) return (b / 1048576).toFixed(2) + ' Mbps';
      if (b > 1024) return (b / 1024).toFixed(2) + ' Kbps';
      return b + ' bps';
    }

    const rows = result.recordset.map(r => ({
      vpn_key: r.vpn_key,
      name: r.phase1_name || r.tunnel_index,
      phase2: r.phase2_name || '—',
      source: r.local_gateway || '—',
      destination: r.remote_gateway || '—',
      vdom: r.vdom || 'root',
      status: r.status_category || 'healthy',
      latency: parseFloat(r.latency).toFixed(1),
      packetLoss: parseFloat(r.packet_loss).toFixed(2),
      inTraffic: fmtBytes(r.rx_bytes),
      outTraffic: fmtBytes(r.tx_bytes),
      encryption: 'AES-256',
      authentication: 'SHA-256',
    }));

    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('❌ /api/vpn error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/events
// Returns event timeline for Command Center
// ─────────────────────────────────────────────────────────
app.get('/api/events', async (req, res) => {
  try {
    const db = await getPool();
    const result = await db.request().query(`
      SELECT TOP 50
        f.monitoring_key,
        d.device_name,
        d.ip_address,
        e.event_type,
        e.event_code,
        e.severity,
        e.description     AS event_description,
        s.status_label,
        s.status_category,
        dt.full_date,
        tm.full_time
      FROM FACT_NETWORK_MONITORING f
      INNER JOIN DIM_DEVICE d  ON f.device_key = d.device_key
      LEFT  JOIN DIM_EVENT  e  ON f.event_key  = e.event_key
      LEFT  JOIN DIM_STATUS s  ON f.status_key = s.status_key
      INNER JOIN DIM_DATE   dt ON f.date_key   = dt.date_key
      INNER JOIN DIM_TIME   tm ON f.time_key   = tm.time_key
      WHERE e.event_type IS NOT NULL
      ORDER BY dt.date_key DESC, tm.time_key DESC
    `);

    const rows = result.recordset.map(r => ({
      id: r.monitoring_key,
      device: r.device_name,
      ip: r.ip_address,
      type: r.event_type || 'System',
      code: r.event_code,
      severity: r.severity || 'info',
      message: r.event_description || `${r.event_type} on ${r.device_name}`,
      status: r.status_label || r.status_category,
      date: r.full_date,
      time: r.full_time,
      timestamp: `${r.full_date} ${String(r.full_time || '').slice(0, 5)}`,
    }));

    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('❌ /api/events error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/test-db
// Returns database connection status
// ─────────────────────────────────────────────────────────
app.get('/api/test-db', async (req, res) => {
  try {
    const db = await getPool();
    await db.request().query('SELECT 1 as test');
    res.json({ success: true, message: 'Connected to ' + process.env.DB_DATABASE });
  } catch (err) {
    console.error('❌ /api/test-db error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Health check ──────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// ── Start Server ──────────────────────────────────────────
const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Supervision API running on http://localhost:${PORT}`);
  console.log(`   DB_SERVER:   ${process.env.DB_SERVER}`);
  console.log(`   DB_DATABASE: ${process.env.DB_DATABASE}`);
  console.log(`   Auth Mode:   ${useWindowsAuth ? 'Windows (Trusted)' : 'SQL Server'}`);
  getPool().catch(err => console.error('❌ DB connection failed:', err.message));
});
