const STORAGE_KEY = 'depot_sme_agadir_employees';
const getEmployees = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
const saveEmployees = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

function exportData() {
  const blob = new Blob([JSON.stringify(getEmployees(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'depot_sme_backup.json';
  a.click();
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const incoming = JSON.parse(e.target.result);
      const existing = getEmployees();
      const cins = new Set(existing.map(emp => emp.cin));
      let added = 0;
      incoming.forEach(emp => {
        if (!cins.has(emp.cin)) { existing.push(emp); cins.add(emp.cin); added++; }
      });
      saveEmployees(existing);
      alert(added + ' employé(s) ajouté(s)');
    } catch { alert('Fichier invalide'); }
  };
  reader.readAsText(file);
}

console.log('DEPOT SME AGADIR - Système initialisé');