

const DATA_DIR = process.cwd();

export async function getDashboardData() {
  try {
    // Fetch data from APIs
    // Revalidate every 30 seconds for instant data, 1 hour for master
    const [instantRes, masterRes] = await Promise.all([
      fetch('https://www.powerz.in/datacollector/pithampur_jsonpush_instantv1.php', { next: { revalidate: 30 } }),
      fetch('https://www.powerz.in/datacollector/pithampur_jsonpush_masterv1.php', { next: { revalidate: 3600 } })
    ]);

    if (!instantRes.ok || !masterRes.ok) {
      throw new Error('Failed to fetch data from API');
    }

    const instantText = await instantRes.text();
    const masterText = await masterRes.text();
    
    let instantDataRaw, masterDataRaw;
    try {
        instantDataRaw = JSON.parse(instantText);
        masterDataRaw = JSON.parse(masterText);
    } catch (e) {
        console.error("JSON Parse Error:", e);
        // Fallback to empty if parse fails
        return [];
    }

    const instantData = instantDataRaw.Instant || [];
    const masterData = masterDataRaw.Master || [];

    // Create a map of Master data for quick lookup
    const masterMap = new Map();
    masterData.forEach(item => {
      // Try to normalize ID
      // SPZ301FPL1001 -> SPZFPL1001
      const normalizedId = item["Pillar Id"].replace('SPZ301', 'SPZ');
      masterMap.set(normalizedId, item);
      masterMap.set(item["Pillar Id"], item);
    });

    // Merge data
    const mergedData = instantData.map(instantItem => {
      const masterItem = masterMap.get(instantItem["Pillar Id"]) || {};
      return {
        ...instantItem,
        ...masterItem,
        id: instantItem["Pillar Id"],
      };
    });

    return mergedData;
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}

export async function getStats(data) {
  const totalDevices = data.length;
  const activeAlerts = data.filter(d => d.Alerts && d.Alerts !== "No Alert" && d.Alerts !== "").length;
  const totalEnergy = data.reduce((acc, curr) => acc + parseFloat(curr["Total Energy Consumed (kWh)"] || 0), 0);
  const onLoad = data.filter(d => d.Relay_R === "ON" || d.Relay_Y === "ON" || d.Relay_B === "ON").length;

  return {
    totalDevices,
    activeAlerts,
    totalEnergy: totalEnergy.toFixed(2),
    onLoad
  };
}

export async function getAnalysis(data) {
  // Alerts Breakdown
  const alertsMap = {};
  data.forEach(d => {
    const alert = d.Alerts;
    if (alert && alert !== "No Alert" && alert !== "") {
      alertsMap[alert] = (alertsMap[alert] || 0) + 1;
    }
  });
  const alertsDistribution = Object.entries(alertsMap).map(([name, value]) => ({ name, value }));

  // Phase Load Analysis
  let loadR = 0, loadY = 0, loadB = 0;
  data.forEach(d => {
    loadR += parseFloat(d.Pwr_R || 0);
    loadY += parseFloat(d.Pwr_Y || 0);
    loadB += parseFloat(d.Pwr_B || 0);
  });

  const phaseLoad = [
    { name: 'Phase R', value: loadR },
    { name: 'Phase Y', value: loadY },
    { name: 'Phase B', value: loadB },
  ];

  return {
    alertsDistribution,
    phaseLoad
  };
}
