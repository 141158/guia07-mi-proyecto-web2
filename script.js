// Array to hold contacts
let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

// DOM elements
const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts-list');

// Function to render contacts
function renderContacts() {
    contactsList.innerHTML = '';
    if (contacts.length === 0) {
        contactsList.innerHTML = '<p>No hay contactos registrados.</p>';
        return;
    }
    contacts.forEach((contact, index) => {
        const contactDiv = document.createElement('div');
        contactDiv.className = 'contact';
        contactDiv.innerHTML = `
            <div class="contact-info">
                <strong>${contact.name}</strong><br>
                <span>${contact.phone}</span><br>
                <span>${contact.email}</span>
            </div>
            <div class="contact-actions">
                <button class="btn-view" onclick="viewContact(${index})">Ver</button>
                <button class="btn-delete" onclick="deleteContact(${index})">Eliminar</button>
            </div>
        `;
        contactsList.appendChild(contactDiv);
    });
}

// Function to add contact
function addContact(name, phone, email) {
    const contact = { name, phone, email };
    contacts.push(contact);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    renderContacts();
}

// Function to delete contact
function deleteContact(index) {
    if (confirm(`¿Estás seguro de que quieres eliminar el contacto "${contacts[index].name}"?`)) {
        contacts.splice(index, 1);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        renderContacts();
        alert('Contacto eliminado.');
    }
}

// Function to view contact
function viewContact(index) {
    const contact = contacts[index];
    document.getElementById('view-name').textContent = `Nombre: ${contact.name}`;
    document.getElementById('view-phone').textContent = `Teléfono: ${contact.phone}`;
    document.getElementById('view-email').textContent = `Email: ${contact.email}`;
    document.getElementById('contact-view').style.display = 'block';
}

// Function to close view
function closeView() {
    document.getElementById('contact-view').style.display = 'none';
}

// Event listener for form submit
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !phone || !email) {
        alert('Todos los campos son obligatorios.');
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert('El teléfono debe tener 10 dígitos.');
        return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
        alert('Correo electrónico inválido.');
        return;
    }

    addContact(name, phone, email);
    contactForm.reset();
    alert('Contacto agregado exitosamente.');
});

// Initial render
renderContacts();

// Event listener for form submit
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !phone || !email) {
        alert('Todos los campos son obligatorios.');
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert('El teléfono debe tener 10 dígitos.');
        return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
        alert('Correo electrónico inválido.');
        return;
    }

    addContact(name, phone, email);
    contactForm.reset();
    alert('Contacto agregado exitosamente.');
});

// Initial render
renderContacts();