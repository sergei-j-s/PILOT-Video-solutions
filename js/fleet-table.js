(function () {
  const API_URL = 'http://localhost:3000/api/fleet';

  const loader = document.getElementById('fleetLoader');
  const errorBox = document.getElementById('fleetError');
  const table = document.getElementById('fleetTable');
  const tbody = document.getElementById('fleetTbody');

  function getSensorValue(sensorStatus, name) {
    if (!Array.isArray(sensorStatus)) return '—';
    const sensor = sensorStatus.find((s) => s.name === name);
    return sensor ? sensor.hum_value : '—';
  }

  function formatTimestamp(ts) {
    if (!ts) return '—';
    const date = new Date(Number(ts) * 1000);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function getIgnitionClass(value) {
    if (!value || value === '—') return '';
    return value.toLowerCase() === 'on' ? 'fleet-badge fleet-badge--on' : 'fleet-badge fleet-badge--off';
  }

  function renderTable(list) {
    tbody.innerHTML = list
      .map((item) => {
        const st = item.status || {};
        const ss = st.sensors_status || [];
        const ignition = getSensorValue(ss, 'Ignition sensor');
        const power = getSensorValue(ss, 'External power supply');
        const speed = st.speed != null ? st.speed : '—';
        const mileage = item.current_mileage != null ? item.current_mileage.toLocaleString('ru-RU') : '—';

        return `<tr>
          <td class="fleet-table__vehicle">${item.vehiclenumber || '—'}</td>
          <td>${item.type || '—'}</td>
          <td>${item.folder || '—'}</td>
          <td class="fleet-table__num">${mileage}</td>
          <td class="fleet-table__num">${speed}</td>
          <td><span class="${getIgnitionClass(ignition)}">${ignition}</span></td>
          <td>${power}</td>
          <td class="fleet-table__date">${formatTimestamp(st.unixtimestamp)}</td>
        </tr>`;
      })
      .join('');
  }

  function showError(msg) {
    loader.hidden = true;
    errorBox.hidden = false;
    errorBox.textContent = msg;
  }

  fetch(API_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (data.code !== 0) throw new Error(data.msg || 'API error');
      loader.hidden = true;
      table.hidden = false;
      renderTable(data.list || []);
    })
    .catch((err) => {
      showError(`Failed to load fleet data: ${err.message}`);
    });
})();
