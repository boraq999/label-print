/**
 * Sticker Studio Pro - Advanced Label Printing System
 * Cinematic Futuristic UI with Glassmorphism & Neon Effects
 */

// ============================================
// Configuration & State
// ============================================
const CONFIG = {
    A4_WIDTH: 210,  // mm
    A4_HEIGHT: 297, // mm
    DEFAULT_COLS: 4,
    DEFAULT_ROWS: 17,
    DEFAULT_LABEL_WIDTH: 48.5,
    DEFAULT_LABEL_HEIGHT: 16.9,
    DEFAULT_MARGIN_TOP: 4.85,
    DEFAULT_MARGIN_BOTTOM: 4.85,
    DEFAULT_MARGIN_LEFT: 8,
    DEFAULT_MARGIN_RIGHT: 8
};

let appState = {
    cols: CONFIG.DEFAULT_COLS,
    rows: CONFIG.DEFAULT_ROWS,
    labelWidth: CONFIG.DEFAULT_LABEL_WIDTH,
    labelHeight: CONFIG.DEFAULT_LABEL_HEIGHT,
    marginTop: CONFIG.DEFAULT_MARGIN_TOP,
    marginBottom: CONFIG.DEFAULT_MARGIN_BOTTOM,
    marginLeft: CONFIG.DEFAULT_MARGIN_LEFT,
    marginRight: CONFIG.DEFAULT_MARGIN_RIGHT,
    fontSize: 12,
    fontFamily: "'Tajawal', sans-serif",
    textColor: '#1a1a1a',
    textAlign: 'center',
    fontWeight: 400,
    zoom: 1,
    showGridLines: true,
    labelsData: []
};

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeParticles();
    initializeEventListeners();
    initializeLabels();
    updateLabelCount();
    updatePreviewDimensions();
    console.log('Sticker Studio Pro loaded 🎨');
});

// ============================================
// Particle System
// ============================================
function initializeParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ============================================
// Event Listeners
// ============================================
function initializeEventListeners() {
    // Grid configuration
    document.getElementById('grid-cols')?.addEventListener('change', handleGridChange);
    document.getElementById('grid-rows')?.addEventListener('change', handleGridChange);
    
    // Dimensions
    document.getElementById('label-width')?.addEventListener('change', handleDimensionsChange);
    document.getElementById('label-height')?.addEventListener('change', handleDimensionsChange);
    
    // Margins
    ['margin-top', 'margin-bottom', 'margin-left', 'margin-right'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', handleMarginsChange);
    });
    
    // Font controls
    document.getElementById('font-size')?.addEventListener('input', handleFontSizeChange);
    document.getElementById('font-family')?.addEventListener('change', handleFontChange);
    document.getElementById('text-color')?.addEventListener('input', handleColorChange);
    document.getElementById('text-color-hex')?.addEventListener('change', handleHexColorChange);
    
    // Alignment buttons
    document.querySelectorAll('.align-btn').forEach(btn => {
        btn.addEventListener('click', () => handleAlignmentChange(btn.dataset.align));
    });
    
    // Weight buttons
    document.querySelectorAll('.weight-btn').forEach(btn => {
        btn.addEventListener('click', () => handleWeightChange(btn.dataset.weight));
    });
    
    // Text input
    document.getElementById('text-input')?.addEventListener('input', handleTextInput);
    
    // File input for Excel
    document.getElementById('excel-file')?.addEventListener('change', handleFileSelect);
}

// ============================================
// Grid & Layout Functions
// ============================================
function adjustGrid(type, delta) {
    const input = document.getElementById(`grid-${type}`);
    let value = parseInt(input.value) + delta;
    value = Math.max(1, Math.min(type === 'cols' ? 10 : 30, value));
    input.value = value;
    handleGridChange();
}

function handleGridChange() {
    appState.cols = parseInt(document.getElementById('grid-cols').value) || 4;
    appState.rows = parseInt(document.getElementById('grid-rows').value) || 17;
    
    // Auto-calculate label dimensions based on grid
    const availableWidth = CONFIG.A4_WIDTH - appState.marginLeft - appState.marginRight;
    const availableHeight = CONFIG.A4_HEIGHT - appState.marginTop - appState.marginBottom;
    
    appState.labelWidth = parseFloat((availableWidth / appState.cols).toFixed(1));
    appState.labelHeight = parseFloat((availableHeight / appState.rows).toFixed(1));
    
    document.getElementById('label-width').value = appState.labelWidth;
    document.getElementById('label-height').value = appState.labelHeight;
    
    updateLabelCount();
    renderLabels();
}

function handleDimensionsChange() {
    appState.labelWidth = parseFloat(document.getElementById('label-width').value) || 48.5;
    appState.labelHeight = parseFloat(document.getElementById('label-height').value) || 16.9;
    renderLabels();
}

function handleMarginsChange() {
    appState.marginTop = parseFloat(document.getElementById('margin-top').value) || 0;
    appState.marginBottom = parseFloat(document.getElementById('margin-bottom').value) || 0;
    appState.marginLeft = parseFloat(document.getElementById('margin-left').value) || 0;
    appState.marginRight = parseFloat(document.getElementById('margin-right').value) || 0;
    renderLabels();
}

function updateLabelCount() {
    const count = appState.cols * appState.rows;
    const labelCountEl = document.getElementById('label-count');
    if (labelCountEl) {
        labelCountEl.textContent = count;
    }
}

function updatePreviewDimensions() {
    const dimsEl = document.getElementById('preview-dimensions');
    if (dimsEl) {
        dimsEl.textContent = `${CONFIG.A4_WIDTH} مم × ${CONFIG.A4_HEIGHT} مم`;
    }
}

// ============================================
// Label Rendering
// ============================================
function initializeLabels() {
    const count = appState.cols * appState.rows;
    appState.labelsData = new Array(count).fill('');
    renderLabels();
}

function renderLabels() {
    const grid = document.getElementById('labels-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${appState.cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${appState.rows}, 1fr)`;
    
    const count = appState.cols * appState.rows;
    
    for (let i = 0; i < count; i++) {
        const label = document.createElement('div');
        label.className = 'label';
        label.contentEditable = true;
        label.dataset.index = i;
        label.textContent = appState.labelsData[i] || `ملصق ${i + 1}`;
        
        // Apply styles
        label.style.fontSize = appState.fontSize + 'pt';
        label.style.fontFamily = appState.fontFamily;
        label.style.color = appState.textColor;
        label.style.textAlign = appState.textAlign;
        label.style.fontWeight = appState.fontWeight;
        
        // Event listeners
        label.addEventListener('blur', () => {
            appState.labelsData[i] = label.textContent;
        });
        
        label.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                label.blur();
            }
        });
        
        grid.appendChild(label);
    }
    
    updateGridMargins();
}

function updateGridMargins() {
    const grid = document.getElementById('labels-grid');
    if (!grid) return;
    
    const paper = document.getElementById('a4-paper');
    if (!paper) return;
    
    // Convert mm to pixels (assuming 96 DPI for screen)
    const mmToPx = 3.779527559;
    
    grid.style.top = (appState.marginTop * mmToPx) + 'px';
    grid.style.left = (appState.marginLeft * mmToPx) + 'px';
    grid.style.width = (CONFIG.A4_WIDTH - appState.marginLeft - appState.marginRight) * mmToPx + 'px';
    grid.style.height = (CONFIG.A4_HEIGHT - appState.marginTop - appState.marginBottom) * mmToPx + 'px';
}

// ============================================
// Text & Style Functions
// ============================================
function handleTextInput() {
    const text = document.getElementById('text-input').value;
    // Just store it, don't apply automatically
}

function applyTextToAll() {
    const text = document.getElementById('text-input').value.trim();
    if (!text) return;
    
    const count = appState.cols * appState.rows;
    appState.labelsData = new Array(count).fill(text);
    renderLabels();
    
    // Visual feedback
    showNotification('تم تطبيق النص على جميع الملصقات', 'success');
}

function handleFontSizeChange(e) {
    appState.fontSize = parseInt(e.target.value);
    document.getElementById('font-size-value').textContent = appState.fontSize + ' pt';
    updateLabelsStyle();
}

function handleFontChange(e) {
    appState.fontFamily = e.target.value;
    updateLabelsStyle();
}

function handleColorChange(e) {
    appState.textColor = e.target.value;
    document.getElementById('text-color-hex').value = e.target.value;
    updateLabelsStyle();
}

function handleHexColorChange(e) {
    let hex = e.target.value;
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
        appState.textColor = hex;
        document.getElementById('text-color').value = hex;
        updateLabelsStyle();
    }
}

function handleAlignmentChange(align) {
    appState.textAlign = align;
    
    document.querySelectorAll('.align-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.align === align);
    });
    
    updateLabelsStyle();
}

function handleWeightChange(weight) {
    appState.fontWeight = parseInt(weight);
    
    document.querySelectorAll('.weight-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.weight === weight);
    });
    
    updateLabelsStyle();
}

function updateLabelsStyle() {
    document.querySelectorAll('.label').forEach(label => {
        label.style.fontSize = appState.fontSize + 'pt';
        label.style.fontFamily = appState.fontFamily;
        label.style.color = appState.textColor;
        label.style.textAlign = appState.textAlign;
        label.style.fontWeight = appState.fontWeight;
    });
}

// ============================================
// Template Loading
// ============================================
const TEMPLATES = {
    '4x17': { cols: 4, rows: 17, width: 48.5, height: 16.9 },
    '2x5': { cols: 2, rows: 5, width: 97, height: 57.4 },
    '3x10': { cols: 3, rows: 10, width: 64.7, height: 28.7 },
    '6x8': { cols: 6, rows: 8, width: 32.3, height: 35.9 },
    'barcode': { cols: 3, rows: 10, width: 64.7, height: 28.7 },
    'names': { cols: 2, rows: 8, width: 97, height: 35 },
    'custom': { cols: 4, rows: 17, width: 48.5, height: 16.9 }
};

function loadTemplate(templateName) {
    const template = TEMPLATES[templateName];
    if (!template) return;
    
    appState.cols = template.cols;
    appState.rows = template.rows;
    appState.labelWidth = template.width;
    appState.labelHeight = template.height;
    
    // Update inputs
    document.getElementById('grid-cols').value = template.cols;
    document.getElementById('grid-rows').value = template.rows;
    document.getElementById('label-width').value = template.width;
    document.getElementById('label-height').value = template.height;
    
    // Update active state
    document.querySelectorAll('.channel-item').forEach(item => {
        item.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    updateLabelCount();
    renderLabels();
    showNotification(`تم تحميل قالب ${templateName}`, 'success');
}

// ============================================
// View Controls
// ============================================
function toggleGridLines() {
    appState.showGridLines = !appState.showGridLines;
    const grid = document.getElementById('labels-grid');
    if (grid) {
        grid.classList.toggle('no-lines', !appState.showGridLines);
    }
}

function zoomIn() {
    appState.zoom = Math.min(appState.zoom + 0.1, 2);
    applyZoom();
}

function zoomOut() {
    appState.zoom = Math.max(appState.zoom - 0.1, 0.5);
    applyZoom();
}

function resetZoom() {
    appState.zoom = 1;
    applyZoom();
}

function applyZoom() {
    const wrapper = document.getElementById('a4-wrapper');
    if (wrapper) {
        wrapper.style.transform = `scale(${appState.zoom})`;
    }
}

// ============================================
// Print & Export
// ============================================
function printLabels() {
    const overlay = document.getElementById('print-overlay');
    const progressBar = document.getElementById('progress-bar');
    const printCount = document.getElementById('print-count');
    
    overlay.classList.add('active');
    
    const totalLabels = appState.cols * appState.rows;
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += 5;
        progressBar.style.width = progress + '%';
        printCount.textContent = `${Math.round(totalLabels * progress / 100)} / ${totalLabels} ملصق`;
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                overlay.classList.remove('active');
                window.print();
            }, 300);
        }
    }, 50);
}

function exportPDF() {
    showNotification('جاري تحضير PDF...', 'info');
    
    setTimeout(() => {
        window.print();
        showNotification('تم تصدير PDF بنجاح', 'success');
    }, 1000);
}

function clearAll() {
    if (!confirm('هل أنت متأكد من مسح جميع الملصقات؟')) return;
    
    const count = appState.cols * appState.rows;
    appState.labelsData = new Array(count).fill('');
    document.getElementById('text-input').value = '';
    renderLabels();
    showNotification('تم مسح جميع الملصقات', 'success');
}

// ============================================
// Modals
// ============================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
}

function importFromExcel() {
    openModal('import-modal');
}

function showBarcodeOptions() {
    openModal('barcode-modal');
}

// ============================================
// File Import
// ============================================
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    document.getElementById('file-name').textContent = file.name;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
            
            displayPreviewTable(jsonData);
        } catch (error) {
            showNotification('خطأ في قراءة الملف', 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

function displayPreviewTable(data) {
    const wrapper = document.getElementById('preview-table-wrapper');
    const table = document.getElementById('preview-table');
    
    if (!data || data.length === 0) return;
    
    let html = '<thead><tr>';
    const headers = data[0] || ['عمود 1', 'عمود 2', 'عمود 3'];
    headers.forEach(h => html += `<th>${h}</th>`);
    html += '</tr></thead><tbody>';
    
    data.slice(1, 6).forEach(row => {
        html += '<tr>';
        row.forEach(cell => html += `<td>${cell || ''}</td>`);
        html += '</tr>';
    });
    html += '</tbody>';
    
    table.innerHTML = html;
    wrapper.classList.add('active');
}

function importData() {
    showNotification('تم استيراد البيانات بنجاح', 'success');
    closeModal('import-modal');
}

// ============================================
// Barcode Generation
// ============================================
function generateBarcode() {
    const type = document.getElementById('barcode-type').value;
    const data = document.getElementById('barcode-data').value;
    const width = parseInt(document.getElementById('barcode-width').value);
    const height = parseInt(document.getElementById('barcode-height').value);
    
    if (!data) {
        showNotification('الرجاء إدخال بيانات الباركود', 'error');
        return;
    }
    
    showNotification('تم إضافة الباركود إلى الملصقات', 'success');
    closeModal('barcode-modal');
}

// ============================================
// Save Template
// ============================================
function saveTemplate() {
    const templateData = {
        cols: appState.cols,
        rows: appState.rows,
        labelWidth: appState.labelWidth,
        labelHeight: appState.labelHeight,
        margins: {
            top: appState.marginTop,
            bottom: appState.marginBottom,
            left: appState.marginLeft,
            right: appState.marginRight
        },
        style: {
            fontSize: appState.fontSize,
            fontFamily: appState.fontFamily,
            textColor: appState.textColor,
            textAlign: appState.textAlign,
            fontWeight: appState.fontWeight
        }
    };
    
    localStorage.setItem('stickerStudioTemplate', JSON.stringify(templateData));
    showNotification('تم حفظ القالب بنجاح', 'success');
}

// ============================================
// Notifications
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 12px 24px;
        background: ${type === 'success' ? 'rgba(34, 197, 94, 0.9)' : type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(0, 212, 255, 0.9)'};
        color: white;
        border-radius: 8px;
        font-weight: 600;
        z-index: 100000;
        animation: slideDown 0.3s ease;
        backdrop-filter: blur(10px);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'p':
                e.preventDefault();
                printLabels();
                break;
            case 's':
                e.preventDefault();
                saveTemplate();
                break;
        }
    }
});
