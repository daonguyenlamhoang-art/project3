// PHẦN JAVASCRIPT - ĐIỀU KHIỂN LOGIC
        let currentRow = null;
        let rowToDelete = null;

        function openAddModal() {
            currentRow = null;
            document.getElementById('modalTitle').innerText = "Thêm mới môn học";
            document.getElementById('btnSave').innerText = "Thêm";
            document.getElementById('subjectName').value = "";
            document.getElementById('statusActive').checked = true;
            document.getElementById('modalForm').style.display = 'flex';
        }

        function openEditModal(icon) {
            currentRow = icon.closest('tr');
            const name = currentRow.cells[0].innerText;
            const isActive = currentRow.cells[1].innerText.includes("Đang hoạt động");

            document.getElementById('modalTitle').innerText = "Cập nhật môn học";
            document.getElementById('btnSave').innerText = "Cập nhật";
            document.getElementById('subjectName').value = name;
            
            if (isActive) document.getElementById('statusActive').checked = true;
            else document.getElementById('statusInactive').checked = true;

            document.getElementById('modalForm').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('modalForm').style.display = 'none';
        }

        function saveSubject() {
            const name = document.getElementById('subjectName').value;
            const status = document.querySelector('input[name="status"]:checked').value;

            if (!name.trim()) {
                alert("Vui lòng nhập tên môn học!");
                return;
            }

            const statusHTML = status === 'active' 
                ? '<span class="status st-active">● Đang hoạt động</span>' 
                : '<span class="status st-inactive">● Ngừng hoạt động</span>';

            if (currentRow) {
                currentRow.cells[0].innerText = name;
                currentRow.cells[1].innerHTML = statusHTML;
            } else {
                const tbody = document.getElementById('subjectTableBody');
                const newRow = tbody.insertRow(0);
                newRow.innerHTML = `
                    <td>${name}</td>
                    <td>${statusHTML}</td>
                    <td class="actions-cell">
                        <i class="fas fa-trash-alt trash" onclick="openDeleteModal(this)"></i>
                        <i class="fas fa-pencil-alt pencil" onclick="openEditModal(this)"></i>
                    </td>
                `;
            }
            closeModal();
        }

        function openDeleteModal(icon) {
            rowToDelete = icon.closest('tr');
            document.getElementById('modalDelete').style.display = 'flex';
        }

        function closeDelete() {
            document.getElementById('modalDelete').style.display = 'none';
        }

        function confirmDelete() {
            if (rowToDelete) {
                rowToDelete.remove();
                closeDelete();
            }
        }

        // Đóng modal khi click ra ngoài vùng trắng
        window.onclick = function(event) {
            if (event.target.className === 'modal-overlay') {
                closeModal();
                closeDelete();
            }
        }

        let currentRowToDelete = null;

// 1. Mở modal và truyền tên môn học vào câu hỏi
function openDeleteModal(element) {
    // Lấy dòng hiện tại
    currentRowToDelete = element.closest('tr');
    
    // Lấy tên môn học từ cột đầu tiên của dòng đó
    const subjectName = currentRowToDelete.cells[0].innerText;
    
    // Cập nhật nội dung câu hỏi trong Modal
    const modalP = document.querySelector('#modalDelete p');
    modalP.innerHTML = `Bạn có chắc chắn muốn xóa môn học <strong>${subjectName}</strong> khỏi hệ thống không?`;
    
    // Hiển thị modal
    document.getElementById('modalDelete').style.display = 'flex';
}

function closeDelete() {
    document.getElementById('modalDelete').style.display = 'none';
}

// 2. Xác nhận xóa và hiện thông báo
function confirmDelete() {
    if (currentRowToDelete) {
        // Xóa dòng khỏi bảng
        currentRowToDelete.remove();
        
        // Đóng modal
        closeDelete();
        
        // Hiện thông báo thành công
        showNotify();
    }
}

function showNotify() {
    const notify = document.getElementById('notifySuccess');
    notify.style.display = 'block';
    
    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        notify.style.display = 'none';
    }, 3000);
}