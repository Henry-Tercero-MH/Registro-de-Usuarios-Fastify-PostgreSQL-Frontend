// Configuración de la API
const API_BASE_URL = 'http://localhost:3000';

// Estado de la aplicación
let products = [];
let isLoading = false;

// Elementos del DOM
const productForm = document.getElementById('product-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoader = document.getElementById('btn-loader');
const productsTable = document.getElementById('products-table');
const productsTbody = document.getElementById('products-tbody');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const emptyState = document.getElementById('empty-state');
const productCount = document.getElementById('product-count');
const confirmModal = document.getElementById('confirm-modal');
const confirmMessage = document.getElementById('confirm-message');
const confirmDeleteBtn = document.getElementById('confirm-delete');
const cancelDeleteBtn = document.getElementById('cancel-delete');

// Variables para confirmación de eliminación
let productToDelete = null;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    productForm.addEventListener('submit', handleFormSubmit);
    confirmDeleteBtn.addEventListener('click', confirmDeleteProduct);
    cancelDeleteBtn.addEventListener('click', closeConfirmModal);
    
    // Cerrar modal al hacer click fuera
    confirmModal.addEventListener('click', (e) => {
        if (e.target === confirmModal) {
            closeConfirmModal();
        }
    });
}

// Cargar productos desde la API
async function loadProducts() {
    try {
        setLoading(true);
        hideAllStates();
        
        const response = await fetch(`${API_BASE_URL}/productos`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            products = data.data;
            renderProducts();
            updateProductCount();
        } else {
            throw new Error(data.error || 'Error al cargar productos');
        }
        
    } catch (error) {
        console.error('Error loading products:', error);
        showError();
        showToast('❌ Error al cargar los productos', 'error');
    } finally {
        setLoading(false);
    }
}

// Renderizar productos en tabla
function renderProducts(productsToRender = products) {
    if (productsToRender.length === 0) {
        showEmptyState();
        return;
    }
    
    hideAllStates();
    productsTbody.innerHTML = '';
    
    productsToRender.forEach(product => {
        const row = createProductRow(product);
        productsTbody.appendChild(row);
    });
    
    productsTable.style.display = 'table';
}

// Crear fila de producto para la tabla
function createProductRow(product) {
    const row = document.createElement('tr');
    
    const formattedDate = new Date(product.fecha_creacion).toLocaleDateString('es-ES');
    const formattedPrice = new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'GTQ'
    }).format(product.precio);
    
    row.innerHTML = `
        <td>${product.id}</td>
        <td>${escapeHtml(product.nombre)}</td>
        <td class="price-cell">${formattedPrice}</td>
        <td class="date-cell">${formattedDate}</td>
        <td class="actions-cell">
            <button onclick="showDeleteConfirmation(${product.id})" class="btn btn-danger btn-small">
                🗑️ Eliminar
            </button>
        </td>
    `;
    
    return row;
}

// Manejar envío del formulario
async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (isLoading) return;
    
    const formData = new FormData(productForm);
    const productData = {
        nombre: formData.get('nombre').trim(),
        precio: parseFloat(formData.get('precio'))
    };
    
    // Validaciones básicas
    if (!productData.nombre) {
        showToast('❌ El nombre del producto es obligatorio', 'error');
        return;
    }
    
    if (productData.precio <= 0) {
        showToast('❌ El precio debe ser mayor a 0', 'error');
        return;
    }
    
    try {
        setFormLoading(true);
        
        const response = await createProduct(productData);
        
        if (response.success) {
            showToast('✅ Producto creado correctamente', 'success');
            resetForm();
            loadProducts();
        } else {
            throw new Error(response.error || 'Error al guardar el producto');
        }
        
    } catch (error) {
        console.error('Error saving product:', error);
        showToast('❌ Error al guardar el producto', 'error');
    } finally {
        setFormLoading(false);
    }
}

// Crear nuevo producto
async function createProduct(productData) {
    const response = await fetch(`${API_BASE_URL}/productos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData)
    });
    
    return await response.json();
}



// Mostrar confirmación de eliminación
function showDeleteConfirmation(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    productToDelete = id;
    confirmMessage.textContent = `¿Estás seguro de que deseas eliminar "${product.nombre}"?`;
    confirmModal.style.display = 'flex';
}

// Confirmar eliminación
async function confirmDeleteProduct() {
    if (!productToDelete) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/productos/${productToDelete}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('✅ Producto eliminado correctamente', 'success');
            loadProducts();
        } else {
            throw new Error(data.error || 'Error al eliminar el producto');
        }
        
    } catch (error) {
        console.error('Error deleting product:', error);
        showToast('❌ Error al eliminar el producto', 'error');
    } finally {
        closeConfirmModal();
    }
}

// Cerrar modal de confirmación
function closeConfirmModal() {
    confirmModal.style.display = 'none';
    productToDelete = null;
}

// Resetear formulario
function resetForm() {
    productForm.reset();
}



// Actualizar contador de productos
function updateProductCount(count = products.length) {
    productCount.textContent = `${count} producto${count !== 1 ? 's' : ''}`;
}

// Estados de la interfaz
function setLoading(loading) {
    isLoading = loading;
    loadingElement.style.display = loading ? 'flex' : 'none';
}

function setFormLoading(loading) {
    submitBtn.disabled = loading;
    btnText.style.display = loading ? 'none' : 'inline';
    btnLoader.style.display = loading ? 'inline-block' : 'none';
}

function showError() {
    hideAllStates();
    errorMessage.style.display = 'block';
}

function showEmptyState() {
    hideAllStates();
    emptyState.style.display = 'block';
}

function hideAllStates() {
    loadingElement.style.display = 'none';
    errorMessage.style.display = 'none';
    emptyState.style.display = 'none';
    productsTable.style.display = 'none';
}

// Mostrar notificaciones toast
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    // Auto-remove después de 5 segundos
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 5000);
}

// Utilidades
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}