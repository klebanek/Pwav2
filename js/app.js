// INOVIT e-Segregator HACCP - Aplikacja główna

// Rejestracja Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(registration => {
        console.log('Service Worker zarejestrowany:', registration.scope);
        showPWAStatus('Aplikacja gotowa do pracy offline', 'success');
      })
      .catch(error => {
        console.log('Błąd rejestracji Service Worker:', error);
      });
  });
}

// Funkcja wyświetlania statusu PWA
function showPWAStatus(message, type = 'info') {
  let statusDiv = document.querySelector('.pwa-status');

  if (!statusDiv) {
    statusDiv = document.createElement('div');
    statusDiv.className = 'pwa-status';
    document.body.appendChild(statusDiv);
  }

  statusDiv.textContent = message;
  statusDiv.classList.add('show');

  setTimeout(() => {
    statusDiv.classList.remove('show');
  }, 3000);
}

// LocalStorage Helper - funkcje do zarządzania danymi
const Storage = {
  // Zapisz dane
  save: function(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Błąd zapisu do localStorage:', e);
      return false;
    }
  },

  // Pobierz dane
  get: function(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Błąd odczytu z localStorage:', e);
      return null;
    }
  },

  // Usuń dane
  remove: function(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Błąd usuwania z localStorage:', e);
      return false;
    }
  },

  // Wyczyść wszystko
  clear: function() {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('Błąd czyszczenia localStorage:', e);
      return false;
    }
  }
};

// Funkcja auto-zapisu formularza
function autoSaveForm(formId, sectionName) {
  const form = document.getElementById(formId);
  if (!form) return;

  const storageKey = `haccp_${sectionName}`;

  // Załaduj zapisane dane przy starcie
  const savedData = Storage.get(storageKey);
  if (savedData) {
    Object.keys(savedData).forEach(key => {
      const field = form.elements[key];
      if (field) {
        field.value = savedData[key];
      }
    });
    showPWAStatus('Załadowano zapisane dane', 'info');
  }

  // Auto-zapis przy zmianie
  form.addEventListener('change', () => {
    const formData = {};
    const elements = form.elements;

    for (let i = 0; i < elements.length; i++) {
      const element = elements[i];
      if (element.name) {
        formData[element.name] = element.value;
      }
    }

    if (Storage.save(storageKey, formData)) {
      showPWAStatus('Dane zapisane', 'success');
    }
  });

  // Zapis przy wysłaniu formularza
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {};
    const elements = form.elements;

    for (let i = 0; i < elements.length; i++) {
      const element = elements[i];
      if (element.name) {
        formData[element.name] = element.value;
      }
    }

    if (Storage.save(storageKey, formData)) {
      showPWAStatus('Formularz zapisany pomyślnie!', 'success');
    }
  });
}

// Funkcja eksportu danych do JSON
function exportData(sectionName) {
  const storageKey = `haccp_${sectionName}`;
  const data = Storage.get(storageKey);

  if (!data) {
    alert('Brak danych do eksportu');
    return;
  }

  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sectionName}_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);

  showPWAStatus('Dane wyeksportowane', 'success');
}

// Funkcja importu danych z JSON
function importData(sectionName, fileInput) {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      const storageKey = `haccp_${sectionName}`;

      if (Storage.save(storageKey, data)) {
        showPWAStatus('Dane zaimportowane - odśwież stronę', 'success');
        setTimeout(() => {
          location.reload();
        }, 1500);
      }
    } catch (error) {
      alert('Błąd importu danych: nieprawidłowy plik');
    }
  };
  reader.readAsText(file);
}

// Funkcja generowania tabeli z danymi
function createDataTable(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const table = document.createElement('table');
  table.innerHTML = `
    <thead>
      <tr>
        <th>Pole</th>
        <th>Wartość</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector('tbody');
  Object.keys(data).forEach(key => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td><strong>${key}</strong></td>
      <td>${data[key]}</td>
    `;
  });

  container.appendChild(table);
}

// Funkcja dodawania wiersza do tabeli
function addTableRow(tableId, rowData = {}) {
  const table = document.getElementById(tableId);
  if (!table) return;

  const tbody = table.querySelector('tbody');
  const row = tbody.insertRow();

  Object.values(rowData).forEach((value, index) => {
    const cell = row.insertCell(index);
    cell.innerHTML = `<input type="text" value="${value}" class="table-input">`;
  });

  // Dodaj przycisk usuwania
  const deleteCell = row.insertCell();
  deleteCell.innerHTML = '<button type="button" onclick="deleteTableRow(this)">Usuń</button>';
}

// Funkcja usuwania wiersza z tabeli
function deleteTableRow(button) {
  const row = button.closest('tr');
  row.remove();
}

// Funkcja zapisywania tabeli do localStorage
function saveTable(tableId, sectionName) {
  const table = document.getElementById(tableId);
  if (!table) return;

  const rows = table.querySelectorAll('tbody tr');
  const data = [];

  rows.forEach(row => {
    const rowData = [];
    const inputs = row.querySelectorAll('input.table-input');
    inputs.forEach(input => {
      rowData.push(input.value);
    });
    if (rowData.length > 0) {
      data.push(rowData);
    }
  });

  const storageKey = `haccp_table_${sectionName}`;
  if (Storage.save(storageKey, data)) {
    showPWAStatus('Tabela zapisana', 'success');
  }
}

// Funkcja ładowania tabeli z localStorage
function loadTable(tableId, sectionName, columnCount) {
  const storageKey = `haccp_table_${sectionName}`;
  const data = Storage.get(storageKey);

  if (data && data.length > 0) {
    data.forEach(rowData => {
      const rowObj = {};
      rowData.forEach((value, index) => {
        rowObj[index] = value;
      });
      addTableRow(tableId, rowObj);
    });
    showPWAStatus('Tabela załadowana', 'info');
  }
}

// Funkcja drukowania
function printPage() {
  window.print();
}

// Funkcja wyświetlania informacji o stanie offline/online
window.addEventListener('online', () => {
  showPWAStatus('Połączenie przywrócone', 'success');
});

window.addEventListener('offline', () => {
  showPWAStatus('Tryb offline - dane zapisywane lokalnie', 'warning');
});

// Funkcja sprawdzająca aktualizacje
function checkForUpdates() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then(registration => {
      if (registration) {
        registration.update();
      }
    });
  }
}

// Sprawdź aktualizacje co 30 minut
setInterval(checkForUpdates, 30 * 60 * 1000);

// Animacja fade-in dla elementów
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('main > *');
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('fade-in');
    }, index * 100);
  });
});

// Eksportuj funkcje do użycia globalnego
window.HaccpApp = {
  Storage,
  autoSaveForm,
  exportData,
  importData,
  addTableRow,
  deleteTableRow,
  saveTable,
  loadTable,
  printPage,
  showPWAStatus
};
