// Data Structure
const rooms = [
    { id: 1, name: 'Ivory Studio', capacity: 4, price: '200k VND/giờ', description: 'Perfect for lessons & small performances' },
    { id: 2, name: 'Golden Hall', capacity: 20, price: '500k VND/giờ', description: 'For group events & recitals' },
    { id: 3, name: 'Melody Lounge', capacity: 8, price: '300k VND/giờ', description: 'Intimate space for rehearsals' }
];

let selectedRoom = null;
let bookings = [];
let feedback = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load data from localStorage
    loadData();
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingDate').setAttribute('min', today);

    // Render room list
    renderRooms();
    
    // Setup event listeners
    setupEventListeners();
    
    // Display booking and feedback history
    displayBookingHistory();
    displayFeedbackHistory();
}

// ============ ROOM SELECTION ============
function renderRooms() {
    const roomList = document.getElementById('roomList');
    roomList.innerHTML = '';
    
    rooms.forEach(room => {
        const roomCard = document.createElement('div');
        roomCard.className = 'room-card';
        roomCard.innerHTML = `
            <h4>${room.name}</h4>
            <p>${room.description}</p>
            <span class="room-price">${room.price}</span>
            <p style="margin-top: 8px; font-size: 12px;">👥 Tối đa ${room.capacity} người</p>
        `;
        
        roomCard.addEventListener('click', () => selectRoom(room.id, roomCard));
        roomList.appendChild(roomCard);
    });
}

function selectRoom(roomId, element) {
    // Remove previous selection
    document.querySelectorAll('.room-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Mark selected room
    element.classList.add('selected');
    selectedRoom = roomId;
    
    // Show continue button
    document.getElementById('nextStep1').style.display = 'block';
}

// ============ STEP NAVIGATION ============
function setupEventListeners() {
    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', switchTab);
    });
    
    // Booking steps
    document.getElementById('nextStep1').addEventListener('click', () => goToStep(2));
    document.getElementById('backStep1').addEventListener('click', () => goToStep(1));
    document.getElementById('nextStep2').addEventListener('click', () => goToStep(3));
    document.getElementById('backStep2').addEventListener('click', () => goToStep(2));
    
    // Submit booking
    document.getElementById('submitBooking').addEventListener('click', submitBooking);
    
    // Rating slider
    document.getElementById('feedbackRating').addEventListener('input', (e) => {
        document.getElementById('ratingDisplay').textContent = e.target.value;
    });
    
    // Submit feedback
    document.getElementById('submitFeedback').addEventListener('click', submitFeedback);
}

function switchTab(e) {
    const tabName = e.target.getAttribute('data-tab');
    
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    e.target.classList.add('active');
}

function goToStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.style.display = 'none';
    });
    
    // Show selected step
    document.getElementById('step' + stepNumber).style.display = 'block';
}

// ============ FORM VALIDATION ============
function validateStep2() {
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    
    if (!date || !time) {
        alert('❌ Vui lòng chọn đầy đủ ngày và giờ');
        return false;
    }
    
    return true;
}

function validateStep3() {
    const name = document.getElementById('bookingName').value.trim();
    const email = document.getElementById('bookingEmail').value.trim();
    
    if (!name || !email) {
        alert('❌ Vui lòng nhập tên và email');
        return false;
    }
    
    // Simple email validation
    if (!email.includes('@')) {
        alert('❌ Email không hợp lệ');
        return false;
    }
    
    return true;
}

// ============ SUBMIT BOOKING ============
function submitBooking() {
    // Validate all steps
    if (!selectedRoom) {
        alert('❌ Vui lòng chọn phòng');
        return;
    }
    
    if (!validateStep3()) {
        return;
    }
    
    // Collect data
    const booking = {
        id: Date.now(),
        room: rooms.find(r => r.id === selectedRoom).name,
        date: document.getElementById('bookingDate').value,
        time: document.getElementById('bookingTime').value,
        duration: document.getElementById('bookingDuration').value,
        name: document.getElementById('bookingName').value,
        email: document.getElementById('bookingEmail').value,
        phone: document.getElementById('bookingPhone').value,
        notes: document.getElementById('bookingNotes').value,
        createdAt: new Date().toLocaleDateString('vi-VN')
    };
    
    // Add to bookings array
    bookings.unshift(booking);
    
    // Save to localStorage
    saveData();
    
    // Show success message
    alert('✅ Đặt phòng thành công!\nChúng tôi sẽ liên hệ với bạn sớm.');
    
    // Reset form
    resetBookingForm();
    
    // Refresh display
    displayBookingHistory();
    
    // Go back to step 1
    selectedRoom = null;
    goToStep(1);
    renderRooms();
}

function resetBookingForm() {
    document.getElementById('bookingDate').value = '';
    document.getElementById('bookingTime').value = '';
    document.getElementById('bookingDuration').value = '1';
    document.getElementById('bookingName').value = '';
    document.getElementById('bookingEmail').value = '';
    document.getElementById('bookingPhone').value = '';
    document.getElementById('bookingNotes').value = '';
    document.getElementById('nextStep1').style.display = 'none';
}

// ============ SUBMIT FEEDBACK ============
function submitFeedback() {
    const comment = document.getElementById('feedbackComment').value.trim();
    
    if (!comment) {
        alert('❌ Vui lòng nhập bình luận');
        return;
    }
    
    // Collect feedback data
    const newFeedback = {
        id: Date.now(),
        rating: parseInt(document.getElementById('feedbackRating').value),
        category: document.getElementById('feedbackCategory').value,
        comment: comment,
        createdAt: new Date().toLocaleDateString('vi-VN')
    };
    
    // Add to feedback array
    feedback.unshift(newFeedback);
    
    // Save to localStorage
    saveData();
    
    // Show success message
    alert('✅ Cảm ơn góp ý của bạn!');
    
    // Reset form
    document.getElementById('feedbackRating').value = '5';
    document.getElementById('feedbackCategory').value = 'service';
    document.getElementById('feedbackComment').value = '';
    document.getElementById('ratingDisplay').textContent = '5';
    
    // Refresh display
    displayFeedbackHistory();
}

// ============ DISPLAY HISTORY ============
function displayBookingHistory() {
    if (bookings.length === 0) {
        document.getElementById('bookingList').style.display = 'none';
        return;
    }
    
    document.getElementById('bookingList').style.display = 'block';
    document.getElementById('bookingCount').textContent = bookings.length;
    
    const historyDiv = document.getElementById('bookingHistory');
    historyDiv.innerHTML = '';
    
    bookings.forEach(booking => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div class="list-item-content">
                <p class="title">${booking.room} - ${booking.date} ${booking.time}</p>
                <p>👤 ${booking.name} | ☎️ ${booking.phone}</p>
                <p class="date">Thời gian: ${booking.duration} giờ | Ngày đặt: ${booking.createdAt}</p>
            </div>
            <button class="btn-cancel" onclick="cancelBooking(${booking.id})">Hủy</button>
        `;
        historyDiv.appendChild(item);
    });
}

function displayFeedbackHistory() {
    if (feedback.length === 0) {
        document.getElementById('feedbackList').style.display = 'none';
        return;
    }
    
    document.getElementById('feedbackList').style.display = 'block';
    document.getElementById('feedbackCount').textContent = feedback.length;
    
    const historyDiv = document.getElementById('feedbackHistory');
    historyDiv.innerHTML = '';
    
    feedback.forEach(item => {
        const stars = '⭐'.repeat(item.rating);
        const feedbackItem = document.createElement('div');
        feedbackItem.className = 'list-item';
        feedbackItem.innerHTML = `
            <div class="list-item-content">
                <p>${stars}</p>
                <p class="title">${item.comment}</p>
                <p class="date">Loại: ${item.category} | Ngày: ${item.createdAt}</p>
            </div>
        `;
        historyDiv.appendChild(feedbackItem);
    });
}

function cancelBooking(id) {
    if (confirm('❓ Bạn chắc chắn muốn hủy đặt phòng này không?')) {
        bookings = bookings.filter(b => b.id !== id);
        saveData();
        displayBookingHistory();
    }
}

// ============ LOCAL STORAGE ============
function saveData() {
    // Save bookings and feedback to browser's localStorage
    localStorage.setItem('musicBoxBookings', JSON.stringify(bookings));
    localStorage.setItem('musicBoxFeedback', JSON.stringify(feedback));
}

function loadData() {
    // Load bookings and feedback from localStorage
    const savedBookings = localStorage.getItem('musicBoxBookings');
    const savedFeedback = localStorage.getItem('musicBoxFeedback');
    
    if (savedBookings) {
        bookings = JSON.parse(savedBookings);
    }
    
    if (savedFeedback) {
        feedback = JSON.parse(savedFeedback);
    }
}