const movies = [
    { 
        id: 1, 
        title: "John Wick", 
        year: 2014, 
        genres: ["Hành động", "Gây cấn"], 
        description: "Một sát thủ nghỉ hưu truy tìm những kẻ đã lấy đi tất cả của mình.", 
        director: "Chad Stahelski", 
        poster: "images/JOHNWICH.jpg", 
        rating: 7.4 
    },
    { 
        id: 2, 
        title: "Interstellar", 
        year: 2014, 
        genres: ["Khoa học", "Phiêu lưu"], 
        description: "Một nhóm phi hành gia du hành qua lỗ đen để cứu nhân loại.", 
        director: "Christopher Nolan", 
        poster: "images/Interstellar.jpg", 
        rating: 8.7 
    },
    { 
        id: 3, 
        title: "Your Name", 
        year: 2016, 
        genres: ["Hoạt hình", "Lãng mạn"], 
        description: "Hai người lạ mặt hoán đổi thân xác cho nhau qua những giấc mơ.", 
        director: "Makoto Shinkai", 
        poster: "images/YourName.jpg", 
        rating: 8.4 
    },
    { 
        id: 4, 
        title: "The Conjuring", 
        year: 2013, 
        genres: ["Kinh dị", "Bí ẩn"], 
        description: "Các nhà điều tra hiện tượng siêu nhiên giúp đỡ một gia đình bị ma ám.", 
        director: "James Wan", 
        poster: "images/conjuring.jpg", 
        rating: 7.5 
    },
    { 
        id: 5, 
        title: "Parasite", 
        year: 2019, 
        genres: ["Tâm lý", "Gây cấn"], 
        description: "Sự phân hóa giàu nghèo dẫn đến những biến cố kinh hoàng.", 
        director: "Bong Joon-ho", 
        poster: "images/parasite.jpg", 
        rating: 8.5 
    },
    { 
        id: 6, 
        title: "Dune: Part Two", 
        year: 2024, 
        genres: ["Khoa học", "Hành động"], 
        description: "Paul Atreides hợp nhất với người Fremen để trả thù.", 
        director: "Denis Villeneuve", 
        poster: "images/dune2.jpg", 
        rating: 8.8 
    },
    { 
        id: 7, 
        title: "Spider-Man", 
        year: 2023, 
        genres: ["Hoạt hình", "Hành động"], 
        description: "Miles Morales dấn thân vào đa vũ trụ Người Nhện.", 
        director: "Joaquim Dos Santos", 
        poster: "images/spiderman.jpg", 
        rating: 8.6 
    },
    { 
        id: 8, 
        title: "The Godfather", 
        year: 1972, 
        genres: ["Hình sự", "Chính kịch"], 
        description: "Câu chuyện về đế chế Mafia của gia tộc Corleone.", 
        director: "Francis Coppola", 
        poster: "images/godfather.jpg", 
        rating: 9.2 
    },
    { 
        id: 9, 
        title: "Coco", 
        year: 2017, 
        genres: ["Hoạt hình", "Gia đình"], 
        description: "Cậu bé Miguel du hành đến vùng đất của người chết.", 
        director: "Lee Unkrich", 
        poster: "images/coco.jpg", 
        rating: 8.4 
    },
    { 
        id: 10, 
        title: "The Dark Knight", 
        year: 2008, 
        genres: ["Hành động", "Hình sự"], 
        description: "Batman đối mặt với kẻ thù nguy hiểm nhất: Joker.", 
        director: "Christopher Nolan", 
        poster: "images/dark-knight.jpg", 
        rating: 9.0 
    },
    { 
        id: 11, 
        title: "Spirited Away", 
        year: 2001, 
        genres: ["Hoạt hình", "Phiêu lưu"], 
        description: "Cô bé Chihiro lạc vào thế giới linh hồn kỳ bí.", 
        director: "Hayao Miyazaki", 
        poster: "images/spirited-away.jpg", 
        rating: 8.6 
    },
    { 
        id: 12, 
        title: "Inception", 
        year: 2010, 
        genres: ["Hành động", "Khoa học"], 
        description: "Kẻ trộm xâm nhập vào giấc mơ để đánh cắp bí mật.", 
        director: "Christopher Nolan", 
        poster: "images/inception.jpg", 
        rating: 8.8 
    }
];

const movieGrid = document.getElementById('movie-grid');
const searchInput = document.getElementById('search-input');
const genreFilters = document.getElementById('genre-filters');
const themeToggle = document.getElementById('theme-toggle');

// 1. Hiển thị danh sách phim
function displayMovies(data) {
    if (data.length === 0) {
        movieGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-muted);">Không tìm thấy phim nào.</p>`;
        return;
    }
    movieGrid.innerHTML = data.map(m => `
        <div class="movie-card" onclick="openModal(${m.id})">
            <div class="rating-badge"><i class="fa-solid fa-star"></i> ${m.rating}</div>
            <img src="${m.poster}" alt="${m.title}">
            <div class="movie-info">
                <h4>${m.title}</h4>
                <p>${m.year} • ${m.genres[0]}</p>
            </div>
        </div>
    `).join('');
}

// 2. Tự động render Thể loại (Hàng dọc)
function initGenres() {
    const genres = [...new Set(movies.flatMap(m => m.genres))];
    genreFilters.innerHTML = genres.map(g => `
        <label class="genre-item">
            <input type="checkbox" class="genre-checkbox" value="${g}" onchange="filterMovies()">
            ${g}
        </label>
    `).join('');
}

// 3. Lọc tích hợp (Tư duy tích hợp: Search + Checkbox)
function filterMovies() {
    const term = searchInput.value.toLowerCase();
    const selectedGenres = Array.from(document.querySelectorAll('.genre-checkbox:checked')).map(cb => cb.value);

    const filtered = movies.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(term);
        const matchesGenre = selectedGenres.length === 0 || selectedGenres.some(g => m.genres.includes(g));
        return matchesSearch && matchesGenre;
    });
    displayMovies(filtered);
}

// 4. Debounce (Tối ưu hiệu năng tìm kiếm)
function debounce(fn, delay = 400) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}
searchInput.addEventListener('input', debounce(filterMovies));

// 5. Modal chi tiết
window.openModal = function(id) {
    const m = movies.find(p => p.id === id);
    const modal = document.getElementById('movie-modal');
    document.getElementById('modal-body').innerHTML = `
        <div style="display: flex; gap: 30px; flex-wrap: wrap;">
            <img src="${m.poster}" style="width: 280px; border-radius: 15px; box-shadow: 0 10px 20px rgba(0,0,0,0.3);">
            <div style="flex: 1; min-width: 250px;">
                <h2 style="font-size: 2rem; margin-bottom: 10px;">${m.title}</h2>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px;">${m.year} | ${m.genres.join(', ')} | <i class="fa-solid fa-star"></i> ${m.rating}</p>
                <p style="line-height: 1.8; margin-bottom: 20px;">${m.description}</p>
                <p><strong>Đạo diễn:</strong> ${m.director}</p>
            </div>
        </div>
    `;
    modal.style.display = "block";
};

// 6. Chế độ Tối/Sáng
themeToggle.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem('movie-theme', next);
});

// Khởi chạy
document.querySelector('.close-btn').onclick = () => document.getElementById('movie-modal').style.display = "none";
window.addEventListener('DOMContentLoaded', () => {
    initGenres();
    displayMovies(movies);
    const saved = localStorage.getItem('movie-theme') || 'light';
    document.body.setAttribute('data-theme', saved);
    themeToggle.innerHTML = saved === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});