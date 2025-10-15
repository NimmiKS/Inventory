// Global variables
let currentVendor = 'emc';
let currentCategory = window.pageCategory || 'san'; // Get from page-specific variable
let allData = [];
let filteredData = [];
let currentPage = 1;
const itemsPerPage = 10;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    loadData(currentCategory, currentVendor);
});

// Setup all event listeners
function setupEventListeners() {
    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentVendor = this.dataset.vendor;
            currentPage = 1;
            loadData(currentCategory, currentVendor);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filteredData = allData.filter(item => {
            return Object.values(item).some(value => 
                String(value).toLowerCase().includes(searchTerm)
            );
        });
        currentPage = 1;
        renderTable();
        updatePagination();
    });

    // Pagination
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
            updatePagination();
        }
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
            updatePagination();
        }
    });

    // Page number buttons
    document.querySelectorAll('.page-number').forEach(btn => {
        btn.addEventListener('click', function() {
            currentPage = parseInt(this.dataset.page);
            renderTable();
            updatePagination();
        });
    });

    // Export to Excel
    document.querySelector('.export-btn').addEventListener('click', exportToExcel);
}

// Load data from API
async function loadData(category, vendor) {
    try {
        const response = await fetch(`/api/projects/${category}/${vendor}`);
        if (!response.ok) throw new Error('Failed to fetch data');
        
        allData = await response.json();
        filteredData = [...allData];
        currentPage = 1;
        
        renderTable();
        updatePagination();
    } catch (error) {
        console.error('Error loading data:', error);
        document.getElementById('tableBody').innerHTML = 
            '<tr><td colspan="8" class="loading">Error loading data. Please try again.</td></tr>';
    }
}

// Render table with current page data
function renderTable() {
    const tableBody = document.getElementById('tableBody');
    
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" class="loading">No data found</td></tr>';
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = filteredData.slice(startIndex, endIndex);

    tableBody.innerHTML = pageData.map(item => `
        <tr>
            <td>${item.sl_no}</td>
            <td>${item.inventory}</td>
            <td>${item.capacity}</td>
            <td>${item.vmax}</td>
            <td>${item.cn}</td>
            <td>${createProgressBar(item.subs, 'red')}</td>
            <td>${createProgressBar(item.aloca, getAlocaColor(item.aloca))}</td>
            <td>${createProgressBar(item.percent, getPercentColor(item.percent))}</td>
        </tr>
    `).join('');
}

// Create progress bar HTML
function createProgressBar(value, color) {
    return `
        <div class="progress-cell">
            <div class="progress-bar">
                <div class="progress-fill ${color}" style="width: ${value}%"></div>
            </div>
            <span class="progress-percentage">${value}%</span>
        </div>
    `;
}

// Get color based on allocation percentage
function getAlocaColor(value) {
    if (value <= 30) return 'cyan';
    if (value <= 50) return 'orange';
    if (value <= 80) return 'orange';
    return 'red';
}

// Get color based on percent value
function getPercentColor(value) {
    if (value <= 20) return 'cyan';
    if (value <= 30) return 'cyan';
    if (value <= 50) return 'blue';
    return 'blue';
}

// Update pagination info and buttons
function updatePagination() {
    const totalItems = filteredData.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    // Update pagination info
    document.getElementById('paginationInfo').textContent = 
        `Showing ${startItem} to ${endItem} of ${totalItems} entries`;

    // Update pagination buttons
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;

    // Update page number buttons
    const pageButtons = document.querySelectorAll('.page-number');
    pageButtons.forEach(btn => {
        const page = parseInt(btn.dataset.page);
        btn.classList.toggle('active', page === currentPage);
        btn.style.display = page <= totalPages ? 'inline-block' : 'none';
    });
}

// Export to Excel (CSV format)
function exportToExcel() {
    if (filteredData.length === 0) {
        alert('No data to export');
        return;
    }

    // Create CSV content
    const headers = ['SL NO', 'INVENTORY', 'CAPACITY', 'VMAX', 'CN', 'SUBS', 'ALOCA', 'PERCENT'];
    const csvContent = [
        headers.join(','),
        ...filteredData.map(item => [
            item.sl_no,
            `"${item.inventory}"`,
            `"${item.capacity}"`,
            `"${item.vmax}"`,
            `"${item.cn}"`,
            item.subs,
            item.aloca,
            item.percent
        ].join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${currentCategory}_${currentVendor}_projects_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
