// Fitness Coach Pro - Enhanced Main JavaScript File

// Enhanced Sample Data with more details
const membersData = [
    {
        id: 'member_001',
        name: 'Ahmet Yılmaz',
        age: 32,
        email: 'ahmet.yilmaz@email.com',
        phone: '+90 555 123 4567',
        joinDate: '2024-09-15',
        avatar: 'https://kimi-web-img.moonshot.cn/img/blog.nasm.org/2f39f5c004dcb324e4cb0714b675b22c36231f01.jpg',
        goals: ['Kilo Verme', 'Kas Kazanma', 'Enerji Artışı'],
        currentWeight: 83.5,
        targetWeight: 80,
        height: 178,
        bodyFat: [18, 17.5, 17, 16.8],
        measurements: {
            chest: [102, 101, 100, 99],
            waist: [95, 93, 91, 89],
            hip: [105, 104, 103, 102],
            arm: [35, 35.5, 36, 36.5],
            thigh: [58, 57, 56, 55]
        },
        lastActivity: '2024-12-05',
        status: 'active',
        tasksCompleted: 23,
        totalTasks: 25,
        exerciseHistory: [
            { date: '2024-12-05', exercises: ['Göğüs Bası', 'Squat', 'Deadlift'], duration: 75, calories: 450 },
            { date: '2024-12-04', exercises: ['Koşu', 'Plank', 'Mekik'], duration: 45, calories: 320 },
            { date: '2024-12-03', exercises: ['Sırt', 'Biceps', 'Triceps'], duration: 60, calories: 380 }
        ],
        nutritionHistory: [
            { date: '2024-12-05', calories: 2200, protein: 150, carbs: 200, fat: 80, water: 2.5 },
            { date: '2024-12-04', calories: 2100, protein: 140, carbs: 180, fat: 75, water: 2.2 },
            { date: '2024-12-03', calories: 2300, protein: 160, carbs: 220, fat: 85, water: 2.8 }
        ],
        personalBests: [
            { exercise: 'Bench Press', weight: 85, date: '2024-11-28' },
            { exercise: 'Squat', weight: 120, date: '2024-11-25' },
            { exercise: 'Deadlift', weight: 140, date: '2024-11-20' }
        ],
        notes: 'Disiplinli ve motive. Protein takviyesi kullanıyor.',
        achievements: ['İlk Ay', '10 Kilo Hedefi', '100 Egzersiz']
    },
    {
        id: 'member_002',
        name: 'Ayşe Kaya',
        age: 28,
        email: 'ayse.kaya@email.com',
        phone: '+90 533 987 6543',
        joinDate: '2024-10-01',
        avatar: 'https://kimi-web-img.moonshot.cn/img/www.trxtraining.com/17c4787b0c889a43ebc62dbacd931a3a7428a684.jpg',
        goals: ['Forma Girme', 'Esneklik', 'Stres Azaltma'],
        currentWeight: 64.2,
        targetWeight: 62,
        height: 165,
        bodyFat: [22, 21.5, 21, 20.8],
        measurements: {
            chest: [88, 87, 86, 85],
            waist: [75, 73, 71, 69],
            hip: [95, 94, 93, 92],
            arm: [28, 28.2, 28.5, 28.8],
            thigh: [52, 51, 50, 49]
        },
        lastActivity: '2024-12-05',
        status: 'active',
        tasksCompleted: 19,
        totalTasks: 20,
        exerciseHistory: [
            { date: '2024-12-05', exercises: ['Yoga', 'Pilates', 'Meditasyon'], duration: 90, calories: 280 },
            { date: '2024-12-04', exercises: ['Cardio Dance', 'Stretching'], duration: 60, calories: 350 },
            { date: '2024-12-03', exercises: ['Pilates', 'Yürüyüş', 'Core'], duration: 75, calories: 300 }
        ],
        nutritionHistory: [
            { date: '2024-12-05', calories: 1800, protein: 90, carbs: 200, fat: 60, water: 2.0 },
            { date: '2024-12-04', calories: 1750, protein: 85, carbs: 190, fat: 55, water: 1.8 },
            { date: '2024-12-03', calories: 1850, protein: 95, carbs: 210, fat: 65, water: 2.1 }
        ],
        personalBests: [
            { exercise: 'Plank', duration: 120, date: '2024-11-30' },
            { exercise: 'Yoga Session', duration: 75, date: '2024-11-27' }
        ],
        notes: 'Yoga ve pilatese çok ilgili. Sabah antrenmanları tercih ediyor.',
        achievements: ['İlk Ay', 'Esneklik Hedefi', '50 Yoga Dersi']
    },
    {
        id: 'member_003',
        name: 'Mehmet Demir',
        age: 35,
        email: 'mehmet.demir@email.com',
        phone: '+90 544 234 5678',
        joinDate: '2024-08-20',
        avatar: 'https://kimi-web-img.moonshot.cn/img/blog.nasm.org/0d70d0179f780ea0ed23ea5dd0609f98275d8676.jpg',
        goals: ['Kilo Verme', 'Dayanıklılık', 'Sağlıklı Yaşam'],
        currentWeight: 92.8,
        targetWeight: 85,
        height: 182,
        bodyFat: [25, 24.5, 24, 23.5],
        measurements: {
            chest: [110, 108, 106, 104],
            waist: [105, 102, 99, 96],
            hip: [110, 108, 106, 104],
            arm: [38, 37.5, 37, 36.5],
            thigh: [62, 60, 58, 56]
        },
        lastActivity: '2024-12-04',
        status: 'active',
        tasksCompleted: 21,
        totalTasks: 24,
        exerciseHistory: [
            { date: '2024-12-04', exercises: ['Koşu', 'Bisiklet', 'Yüzme'], duration: 90, calories: 650 },
            { date: '2024-12-03', exercises: ['Kuvvet Antrenmanı', 'Cardio'], duration: 75, calories: 520 },
            { date: '2024-12-02', exercises: ['Yürüyüş', 'Core', 'Stretching'], duration: 60, calories: 380 }
        ],
        nutritionHistory: [
            { date: '2024-12-04', calories: 2000, protein: 130, carbs: 180, fat: 70, water: 3.0 },
            { date: '2024-12-03', calories: 1950, protein: 125, carbs: 170, fat: 65, water: 2.8 },
            { date: '2024-12-02', calories: 2050, protein: 135, carbs: 190, fat: 75, water: 3.2 }
        ],
        personalBests: [
            { exercise: 'Koşu', distance: 10, time: 45, date: '2024-11-22' },
            { exercise: 'Bisiklet', distance: 25, time: 60, date: '2024-11-18' }
        ],
        notes: 'Kardiyo ağırlıkı çalışıyor. Diz problemi var, dikkatli olmalı.',
        achievements: ['İlk Ay', '20 Kilo Hedefi', 'Maraton Hazırlığı']
    }
];

const exerciseDatabase = [
    { id: 'ex_001', name: 'Bench Press', category: 'Göğüs', equipment: 'Barbell', difficulty: 'Intermediate', muscleGroups: ['Göğüs', 'Triceps', 'Ön Omuz'] },
    { id: 'ex_002', name: 'Squat', category: 'Bacak', equipment: 'Barbell', difficulty: 'Intermediate', muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings'] },
    { id: 'ex_003', name: 'Deadlift', category: 'Sırt', equipment: 'Barbell', difficulty: 'Advanced', muscleGroups: ['Sırt', 'Glutes', 'Hamstrings'] },
    { id: 'ex_004', name: 'Pull-up', category: 'Sırt', equipment: 'Bodyweight', difficulty: 'Intermediate', muscleGroups: ['Sırt', 'Biceps'] },
    { id: 'ex_005', name: 'Plank', category: 'Core', equipment: 'Bodyweight', difficulty: 'Beginner', muscleGroups: ['Core', 'Omuz'] },
    { id: 'ex_006', name: 'Push-up', category: 'Göğüs', equipment: 'Bodyweight', difficulty: 'Beginner', muscleGroups: ['Göğüs', 'Triceps', 'Core'] },
    { id: 'ex_007', name: 'Lunges', category: 'Bacak', equipment: 'Bodyweight', difficulty: 'Beginner', muscleGroups: ['Quadriceps', 'Glutes'] },
    { id: 'ex_008', name: 'Shoulder Press', category: 'Omuz', equipment: 'Dumbbell', difficulty: 'Intermediate', muscleGroups: ['Omuz', 'Triceps'] },
    { id: 'ex_009', name: 'Bicep Curls', category: 'Kol', equipment: 'Dumbbell', difficulty: 'Beginner', muscleGroups: ['Biceps'] },
    { id: 'ex_010', name: 'Tricep Dips', category: 'Kol', equipment: 'Bodyweight', difficulty: 'Intermediate', muscleGroups: ['Triceps'] }
];

const nutritionDatabase = [
    { id: 'food_001', name: 'Tavuk Göğsü (100g)', calories: 165, protein: 31, carbs: 0, fat: 3.6, category: 'Protein' },
    { id: 'food_002', name: 'Yumurta (1 adet)', calories: 78, protein: 6, carbs: 0.6, fat: 5.3, category: 'Protein' },
    { id: 'food_003', name: 'Yulaf (100g)', calories: 389, protein: 17, carbs: 66, fat: 7, category: 'Karbonhidrat' },
    { id: 'food_004', name: 'Avokado (100g)', calories: 160, protein: 2, carbs: 9, fat: 15, category: 'Sağlıklı Yağ' },
    { id: 'food_005', name: 'Muz (1 adet)', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, category: 'Meyve' },
    { id: 'food_006', name: 'Somon (100g)', calories: 208, protein: 20, carbs: 0, fat: 13, category: 'Protein' },
    { id: 'food_007', name: 'Brokoli (100g)', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, category: 'Sebze' },
    { id: 'food_008', name: 'Badem (100g)', calories: 579, protein: 21, carbs: 22, fat: 50, category: 'Sağlıklı Yağ' },
    { id: 'food_009', name: 'Beyaz Pirinç (100g)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, category: 'Karbonhidrat' },
    { id: 'food_010', name: 'Yoğurt (100g)', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, category: 'Protein' }
];

const notificationsData = [
    {
        id: 1,
        type: 'warning',
        message: 'Ali Öztürk 3 gündür aktivite kaydetmedi',
        time: '2 saat önce',
        icon: 'fas fa-exclamation-triangle',
        action: 'reminder'
    },
    {
        id: 2,
        type: 'success',
        message: 'Ayşe Kaya hedef kilosuna ulaştı!',
        time: '4 saat önce',
        icon: 'fas fa-trophy',
        action: 'celebration'
    },
    {
        id: 3,
        type: 'info',
        message: 'Yeni egzersiz programı atandı: Zeynep Aydın',
        time: '6 saat önce',
        icon: 'fas fa-dumbbell',
        action: 'assignment'
    },
    {
        id: 4,
        type: 'message',
        message: 'Mehmet Demir yeni ölçüm girdi',
        time: '8 saat önce',
        icon: 'fas fa-chart-line',
        action: 'measurement'
    },
    {
        id: 5,
        type: 'reminder',
        message: '3 üyenin bugün ölçüm günü',
        time: '12 saat önce',
        icon: 'fas fa-calendar-check',
        action: 'measurement_day'
    }
];

// Calendar functionality
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 
                'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderMemberList();
    renderCalendar();
    renderNotifications();
    initializeProgressChart();
    updateStats();
    setupEventListeners();
    animateElements();
    loadUserPreferences();
}

function renderMemberList() {
    const memberList = document.getElementById('memberList');
    if (!memberList) return;

    memberList.innerHTML = '';
    
    membersData.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'flex items-center space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer';
        memberCard.onclick = () => openMemberDetails(member.id);
        
        const progressPercentage = Math.round((member.tasksCompleted / member.totalTasks) * 100);
        const statusColor = member.status === 'active' ? 'bg-green-500' : 'bg-gray-500';
        
        memberCard.innerHTML = `
            <div class="relative">
                <img src="${member.avatar}" alt="${member.name}" class="w-12 h-12 rounded-full object-cover">
                <div class="absolute -bottom-1 -right-1 w-4 h-4 ${statusColor} rounded-full border-2 border-gray-800"></div>
            </div>
            <div class="flex-1 min-w-0">
                <p class="font-medium text-white truncate">${member.name}</p>
                <p class="text-sm text-gray-400">${member.age} yaşında</p>
                <div class="flex items-center mt-1">
                    <div class="w-full bg-gray-700 rounded-full h-1.5">
                        <div class="bg-gradient-to-r from-orange-500 to-orange-600 h-1.5 rounded-full" style="width: ${progressPercentage}%"></div>
                    </div>
                    <span class="text-xs text-gray-400 ml-2">${progressPercentage}%</span>
                </div>
            </div>
        `;
        
        memberList.appendChild(memberCard);
    });
}

function renderCalendar() {
    const calendar = document.getElementById('calendar');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (!calendar || !currentMonthElement) return;

    currentMonthElement.textContent = `${months[currentMonth]} ${currentYear}`;
    calendar.innerHTML = '';

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Adjust for Turkish calendar (Monday = 0)
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;

    // Empty cells for days before the first day of the month
    for (let i = 0; i < adjustedFirstDay; i++) {
        const emptyCell = document.createElement('div');
        calendar.appendChild(emptyCell);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'aspect-square flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer hover:bg-white/10 transition-colors';
        
        const today = new Date();
        const isToday = day === today.getDate() && 
                       currentMonth === today.getMonth() && 
                       currentYear === today.getFullYear();
        
        if (isToday) {
            dayCell.classList.add('bg-orange-500', 'text-white');
        }

        // Add activity indicators for some days
        const hasActivity = Math.random() > 0.7; // Random activity for demo
        const activityCount = hasActivity ? Math.floor(Math.random() * 5) + 1 : 0;

        dayCell.innerHTML = `
            <span class="text-sm font-medium">${day}</span>
            ${activityCount > 0 ? `<div class="flex space-x-1 mt-1">
                ${Array.from({length: Math.min(activityCount, 3)}, (_, i) => 
                    `<div class="w-1.5 h-1.5 bg-green-400 rounded-full"></div>`
                ).join('')}
                ${activityCount > 3 ? '<div class="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>' : ''}
            </div>` : ''}
        `;

        dayCell.onclick = () => selectDate(day);
        calendar.appendChild(dayCell);
    }
}

function renderNotifications() {
    const notificationsContainer = document.getElementById('notifications');
    if (!notificationsContainer) return;

    notificationsContainer.innerHTML = '';
    
    notificationsData.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = 'flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer';
        notificationElement.onclick = () => handleNotificationClick(notification);
        
        const iconColor = {
            'warning': 'text-yellow-400',
            'success': 'text-green-400',
            'info': 'text-blue-400',
            'message': 'text-purple-400',
            'reminder': 'text-orange-400'
        }[notification.type];

        notificationElement.innerHTML = `
            <div class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <i class="${notification.icon} ${iconColor}"></i>
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm text-white">${notification.message}</p>
                <p class="text-xs text-gray-400 mt-1">${notification.time}</p>
            </div>
        `;
        
        notificationsContainer.appendChild(notificationElement);
    });
}

function initializeProgressChart() {
    const chartElement = document.getElementById('progressChart');
    if (!chartElement) return;

    const chart = echarts.init(chartElement);
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: '#ff6b35',
            textStyle: {
                color: '#ffffff'
            }
        },
        legend: {
            data: ['Ortalama Kilo', 'Aktivite Oranı', 'Hedef Uyumu'],
            textStyle: {
                color: '#ffffff'
            },
            top: 10
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Hafta 1', 'Hafta 2', 'Hafta 3', 'Hafta 4'],
            axisLine: {
                lineStyle: {
                    color: '#4a5568'
                }
            },
            axisLabel: {
                color: '#a0aec0'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#4a5568'
                }
            },
            axisLabel: {
                color: '#a0aec0'
            },
            splitLine: {
                lineStyle: {
                    color: '#2d3748'
                }
            }
        },
        series: [
            {
                name: 'Ortalama Kilo',
                type: 'line',
                smooth: true,
                data: [82.5, 81.8, 81.2, 80.5],
                lineStyle: {
                    color: '#ff6b35',
                    width: 3
                },
                itemStyle: {
                    color: '#ff6b35'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(255, 107, 53, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(255, 107, 53, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Aktivite Oranı',
                type: 'line',
                smooth: true,
                data: [75, 82, 88, 91],
                lineStyle: {
                    color: '#38a169',
                    width: 3
                },
                itemStyle: {
                    color: '#38a169'
                }
            },
            {
                name: 'Hedef Uyumu',
                type: 'line',
                smooth: true,
                data: [68, 75, 82, 87],
                lineStyle: {
                    color: '#3182ce',
                    width: 3
                },
                itemStyle: {
                    color: '#3182ce'
                }
            }
        ]
    };

    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function updateStats() {
    const activeMembers = membersData.filter(m => m.status === 'active').length;
    const totalTasks = membersData.reduce((sum, member) => sum + member.totalTasks, 0);
    const completedTasks = membersData.reduce((sum, member) => sum + member.tasksCompleted, 0);

    document.getElementById('activeMembers').textContent = activeMembers;
    document.getElementById('dailyTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
}

function setupEventListeners() {
    // Calendar navigation
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');

    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
    }

    // Quick action buttons
    const quickActionButtons = document.querySelectorAll('.glass-effect button');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.querySelector('span')?.textContent;
            if (buttonText) {
                handleQuickAction(buttonText);
            }
        });
    });
}

function handleQuickAction(action) {
    switch(action) {
        case 'Görev Atama':
            showTaskAssignmentModal();
            break;
        case 'Ölçüm Girişi':
            showMeasurementModal();
            break;
        case 'Toplu Mesaj':
            showMessageModal();
            break;
        case 'Yeni Üye Ekle':
            showAddMemberModal();
            break;
        default:
            showComingSoonAlert();
    }
}

// Enhanced Modal Functions
function showTaskAssignmentModal() {
    const modal = createModal('Görev Atama', `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Üye Seçin</label>
                <select id="taskMemberSelect" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="">Üye Seçin</option>
                    ${membersData.map(member => `<option value="${member.id}">${member.name}</option>`).join('')}
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Görev Türü</label>
                <select id="taskTypeSelect" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="exercise">Egzersiz</option>
                    <option value="nutrition">Beslenme</option>
                    <option value="measurement">Ölçüm</option>
                </select>
            </div>
            <div id="taskDetails">
                <!-- Dynamic content based on task type -->
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Tarih</label>
                <input type="date" id="taskDate" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Not</label>
                <textarea id="taskNote" rows="3" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Görev notu..."></textarea>
            </div>
        </div>
    `, [
        { text: 'İptal', class: 'bg-gray-600 hover:bg-gray-700', onclick: 'closeModal()' },
        { text: 'Görev Ata', class: 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700', onclick: 'assignTask()' }
    ]);
    
    // Add event listener for task type change
    document.getElementById('taskTypeSelect').addEventListener('change', updateTaskDetails);
    
    // Set default date to today
    document.getElementById('taskDate').value = new Date().toISOString().split('T')[0];
}

function updateTaskDetails() {
    const taskType = document.getElementById('taskTypeSelect').value;
    const taskDetails = document.getElementById('taskDetails');
    
    let content = '';
    switch(taskType) {
        case 'exercise':
            content = `
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Egzersiz</label>
                    <select class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                        <option value="">Egzersiz Seçin</option>
                        ${exerciseDatabase.map(ex => `<option value="${ex.id}">${ex.name}</option>`).join('')}
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Set</label>
                        <input type="number" min="1" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Tekrar</label>
                        <input type="number" min="1" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    </div>
                </div>
            `;
            break;
        case 'nutrition':
            content = `
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Öğün</label>
                    <select class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                        <option value="">Öğün Seçin</option>
                        <option value="breakfast">Kahvaltı</option>
                        <option value="lunch">Öğle Yemeği</option>
                        <option value="dinner">Akşam Yemeği</option>
                        <option value="snack">Ara Öğün</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Hedef Kalori</label>
                    <input type="number" min="1" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                </div>
            `;
            break;
        case 'measurement':
            content = `
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Kilo (kg)</label>
                        <input type="number" step="0.1" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Yağ Oranı (%)</label>
                        <input type="number" step="0.1" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    </div>
                </div>
            `;
            break;
    }
    
    taskDetails.innerHTML = content;
}

function assignTask() {
    const memberId = document.getElementById('taskMemberSelect').value;
    const taskType = document.getElementById('taskTypeSelect').value;
    const taskDate = document.getElementById('taskDate').value;
    const taskNote = document.getElementById('taskNote').value;
    
    if (!memberId || !taskType || !taskDate) {
        alert('Lütfen tüm zorunlu alanları doldurun!');
        return;
    }
    
    // Simulate task assignment
    const member = membersData.find(m => m.id === memberId);
    if (member) {
        member.totalTasks += 1;
        updateStats();
        renderMemberList();
        
        // Show success message
        showNotification('Görev başarıyla atandı!', 'success');
    }
    
    closeModal();
}

function showMeasurementModal() {
    const modal = createModal('Ölçüm Girişi', `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Üye Seçin</label>
                <select id="measurementMemberSelect" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="">Üye Seçin</option>
                    ${membersData.map(member => `<option value="${member.id}">${member.name}</option>`).join('')}
                </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Kilo (kg)</label>
                    <input type="number" step="0.1" id="measurementWeight" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Vücut Yağ Oranı (%)</label>
                    <input type="number" step="0.1" id="measurementBodyFat" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Bel Çevresi (cm)</label>
                    <input type="number" step="0.1" id="measurementWaist" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Göğüs Çevresi (cm)</label>
                    <input type="number" step="0.1" id="measurementChest" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Not</label>
                <textarea id="measurementNote" rows="2" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Ölçüm notu..."></textarea>
            </div>
        </div>
    `, [
        { text: 'İptal', class: 'bg-gray-600 hover:bg-gray-700', onclick: 'closeModal()' },
        { text: 'Kaydet', class: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700', onclick: 'saveMeasurement()' }
    ]);
}

function saveMeasurement() {
    const memberId = document.getElementById('measurementMemberSelect').value;
    const weight = document.getElementById('measurementWeight').value;
    const bodyFat = document.getElementById('measurementBodyFat').value;
    const waist = document.getElementById('measurementWaist').value;
    const chest = document.getElementById('measurementChest').value;
    const note = document.getElementById('measurementNote').value;
    
    if (!memberId || !weight) {
        alert('Lütfen en az üye ve kilo bilgisini girin!');
        return;
    }
    
    // Save measurement data
    const member = membersData.find(m => m.id === memberId);
    if (member) {
        member.currentWeight = parseFloat(weight);
        if (bodyFat) member.bodyFat.push(parseFloat(bodyFat));
        
        // Update last activity
        member.lastActivity = new Date().toISOString().split('T')[0];
        
        showNotification('Ölçüm başarıyla kaydedildi!', 'success');
        updateStats();
    }
    
    closeModal();
}

function showMessageModal() {
    const modal = createModal('Toplu Mesaj Gönder', `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Mesaj Türü</label>
                <select id="messageType" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option value="motivation">Motivasyon</option>
                    <option value="reminder">Hatırlatma</option>
                    <option value="celebration">Tebrik</option>
                    <option value="information">Bilgilendirme</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Alıcılar</label>
                <div class="space-y-2 max-h-32 overflow-y-auto">
                    ${membersData.map(member => `
                        <label class="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" checked class="message-recipient w-4 h-4 text-orange-500 bg-gray-700 border-gray-600 rounded focus:ring-orange-500" data-member="${member.id}">
                            <span>${member.name}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Mesaj Başlığı</label>
                <input type="text" id="messageTitle" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Mesaj başlığı...">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Mesaj İçeriği</label>
                <textarea id="messageContent" rows="4" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Mesajınızı yazın..."></textarea>
            </div>
        </div>
    `, [
        { text: 'İptal', class: 'bg-gray-600 hover:bg-gray-700', onclick: 'closeModal()' },
        { text: 'Gönder', class: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700', onclick: 'sendMessage()' }
    ]);
}

function sendMessage() {
    const messageType = document.getElementById('messageType').value;
    const messageTitle = document.getElementById('messageTitle').value;
    const messageContent = document.getElementById('messageContent').value;
    const recipients = document.querySelectorAll('.message-recipient:checked');
    
    if (!messageTitle || !messageContent || recipients.length === 0) {
        alert('Lütfen tüm alanları doldurun ve en az bir alıcı seçin!');
        return;
    }
    
    // Simulate message sending
    showNotification(`Mesaj ${recipients.length} üyeye başarıyla gönderildi!`, 'success');
    
    closeModal();
}

function showAddMemberModal() {
    const modal = createModal('Yeni Üye Ekle', `
        <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Ad Soyad</label>
                    <input type="text" id="newMemberName" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Ad Soyad">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Yaş</label>
                    <input type="number" min="18" max="100" id="newMemberAge" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Yaş">
                </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">E-posta</label>
                    <input type="email" id="newMemberEmail" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="E-posta">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Telefon</label>
                    <input type="tel" id="newMemberPhone" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Telefon">
                </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Boy (cm)</label>
                    <input type="number" min="100" max="250" id="newMemberHeight" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Boy">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Başlangıç Kilo (kg)</label>
                    <input type="number" step="0.1" min="30" max="300" id="newMemberWeight" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Kilo">
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Hedefler</label>
                <div class="grid grid-cols-2 gap-2">
                    ${['Kilo Verme', 'Kas Kazanma', 'Forma Girme', 'Esneklik', 'Dayanıklılık', 'Stres Azaltma'].map(goal => `
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="new-member-goal w-4 h-4 text-orange-500 bg-gray-700 border-gray-600 rounded focus:ring-orange-500" value="${goal}">
                            <span class="text-sm">${goal}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Hedef Kilo (kg)</label>
                <input type="number" step="0.1" min="30" max="300" id="newMemberTargetWeight" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Hedef Kilo">
            </div>
        </div>
    `, [
        { text: 'İptal', class: 'bg-gray-600 hover:bg-gray-700', onclick: 'closeModal()' },
        { text: 'Üye Ekle', class: 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700', onclick: 'addNewMember()' }
    ]);
}

function addNewMember() {
    const name = document.getElementById('newMemberName').value;
    const age = parseInt(document.getElementById('newMemberAge').value);
    const email = document.getElementById('newMemberEmail').value;
    const phone = document.getElementById('newMemberPhone').value;
    const height = parseInt(document.getElementById('newMemberHeight').value);
    const weight = parseFloat(document.getElementById('newMemberWeight').value);
    const targetWeight = parseFloat(document.getElementById('newMemberTargetWeight').value);
    
    const selectedGoals = Array.from(document.querySelectorAll('.new-member-goal:checked')).map(cb => cb.value);
    
    if (!name || !age || !email || !height || !weight || selectedGoals.length === 0) {
        alert('Lütfen tüm zorunlu alanları doldurun!');
        return;
    }
    
    // Create new member
    const newMember = {
        id: `member_${String(membersData.length + 1).padStart(3, '0')}`,
        name,
        age,
        email,
        phone,
        joinDate: new Date().toISOString().split('T')[0],
        avatar: 'https://kimi-web-img.moonshot.cn/img/blog.nasm.org/2f39f5c004dcb324e4cb0714b675b22c36231f01.jpg',
        goals: selectedGoals,
        currentWeight: weight,
        targetWeight: targetWeight || weight,
        height,
        bodyFat: [Math.random() * 5 + 15], // Random body fat percentage
        measurements: {
            chest: [100],
            waist: [85],
            hip: [95],
            arm: [30],
            thigh: [50]
        },
        lastActivity: new Date().toISOString().split('T')[0],
        status: 'active',
        tasksCompleted: 0,
        totalTasks: 0,
        exerciseHistory: [],
        nutritionHistory: [],
        personalBests: [],
        notes: 'Yeni üye',
        achievements: ['Yeni Üye']
    };
    
    // Add to members array
    membersData.push(newMember);
    
    // Update UI
    renderMemberList();
    updateStats();
    
    showNotification('Yeni üye başarıyla eklendi!', 'success');
    
    closeModal();
}

function showComingSoonAlert() {
    alert('Bu özellik yakında eklenecek!');
}

function selectDate(day) {
    const selectedDate = new Date(currentYear, currentMonth, day);
    console.log('Selected date:', selectedDate);
    
    // Show daily activities for the selected date
    showDailyActivities(selectedDate);
}

function openMemberDetails(memberId) {
    // Navigate to member details page
    window.location.href = `members.html?id=${memberId}`;
}

function handleNotificationClick(notification) {
    switch(notification.action) {
        case 'reminder':
            showMessageModal();
            break;
        case 'celebration':
            alert('Tebrikler! Hedefine ulaştı!');
            break;
        case 'assignment':
            showTaskAssignmentModal();
            break;
        case 'measurement':
            showMeasurementModal();
            break;
        default:
            alert('Bildirim detayı: ' + notification.message);
    }
}

function showDailyActivities(date) {
    const dateStr = date.toLocaleDateString('tr-TR');
    
    // Find activities for this date
    const activities = [];
    membersData.forEach(member => {
        const dayActivities = member.exerciseHistory.filter(ex => ex.date === date.toISOString().split('T')[0]);
        activities.push(...dayActivities.map(activity => ({
            member: member.name,
            ...activity
        })));
    });
    
    let content = `<h3 class="text-lg font-bold mb-4">${dateStr} Aktiviteleri</h3>`;
    
    if (activities.length > 0) {
        content += '<div class="space-y-3">';
        activities.forEach(activity => {
            content += `
                <div class="p-3 bg-white/5 rounded-lg">
                    <div class="flex items-center justify-between">
                        <span class="font-medium">${activity.member}</span>
                        <span class="text-sm text-gray-400">${activity.duration} dk</span>
                    </div>
                    <div class="text-sm text-gray-300 mt-1">${activity.exercises.join(', ')}</div>
                    <div class="text-xs text-gray-400 mt-1">${activity.calories} kalori</div>
                </div>
            `;
        });
        content += '</div>';
    } else {
        content += '<p class="text-gray-400">Bu tarihte aktivite bulunmuyor.</p>';
    }
    
    const modal = createModal('Günlük Aktiviteler', content, [
        { text: 'Kapat', class: 'bg-gray-600 hover:bg-gray-700', onclick: 'closeModal()' }
    ]);
}

// Modal utility functions
function createModal(title, content, buttons) {
    const modal = document.createElement('div');
    modal.id = 'appModal';
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    const buttonsHtml = buttons.map(btn => 
        `<button onclick="${btn.onclick}" class="${btn.class} px-4 py-2 rounded-lg font-medium transition-all duration-300">${btn.text}</button>`
    ).join('');
    
    modal.innerHTML = `
        <div class="glass-effect rounded-2xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-bold">${title}</h3>
                <button onclick="closeModal()" class="text-gray-400 hover:text-white transition-colors">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <div class="mb-6">
                ${content}
            </div>
            <div class="flex space-x-3 justify-end">
                ${buttonsHtml}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    return modal;
}

function closeModal() {
    const modal = document.getElementById('appModal');
    if (modal) {
        modal.remove();
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    const bgColor = {
        'success': 'bg-green-500',
        'error': 'bg-red-500',
        'warning': 'bg-yellow-500',
        'info': 'bg-blue-500'
    }[type] || 'bg-blue-500';
    
    notification.className += ` ${bgColor}`;
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} text-white"></i>
            <span class="text-white font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function animateElements() {
    // Animate stats cards
    anime({
        targets: '.card-hover',
        translateY: [20, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutExpo'
    });

    // Animate member list items
    anime({
        targets: '#memberList > div',
        translateX: [-20, 0],
        opacity: [0, 1],
        delay: anime.stagger(50, {start: 300}),
        duration: 600,
        easing: 'easeOutExpo'
    });

    // Animate notifications
    anime({
        targets: '#notifications > div',
        scale: [0.8, 1],
        opacity: [0, 1],
        delay: anime.stagger(100, {start: 500}),
        duration: 500,
        easing: 'easeOutBack'
    });
}

// Utility functions
function formatDate(date) {
    return date.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function getRandomColor() {
    const colors = ['#ff6b35', '#38a169', '#3182ce', '#805ad5', '#d69e2e'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function loadUserPreferences() {
    // Load user preferences from localStorage
    const preferences = localStorage.getItem('fitnessCoachPreferences');
    if (preferences) {
        // Apply saved preferences
        console.log('User preferences loaded:', JSON.parse(preferences));
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('fitnessCoachData', JSON.stringify({
        members: membersData,
        notifications: notificationsData,
        currentDate: currentDate.toISOString(),
        exerciseDatabase: exerciseDatabase,
        nutritionDatabase: nutritionDatabase
    }));
}

// Load data from localStorage
function loadData() {
    const savedData = localStorage.getItem('fitnessCoachData');
    if (savedData) {
        const data = JSON.parse(savedData);
        // Update data with saved information
        if (data.members) {
            membersData.length = 0;
            membersData.push(...data.members);
        }
        if (data.notifications) {
            notificationsData.length = 0;
            notificationsData.push(...data.notifications);
        }
    }
}

// Auto-save data periodically
setInterval(saveData, 30000); // Save every 30 seconds

// Initialize tooltips and other UI enhancements
function initializeUI() {
    // Add any additional UI initialization here
    console.log('Fitness Coach Pro initialized successfully!');
    
    // Load saved data
    loadData();
    
    // Set up auto-save on page unload
    window.addEventListener('beforeunload', saveData);
}

// Call UI initialization after DOM is loaded
document.addEventListener('DOMContentLoaded', initializeUI);