
document.addEventListener('DOMContentLoaded', function() {
    const btnShowPresets = document.getElementById('presetimage'); 
    const btnBackToMenu = document.getElementById('btn-back-to-menu');
    const menuView = document.getElementById('modal-menu-view');
    const presetView = document.getElementById('modal-preset-view');

    // 「アプリ内の画像から選択」ボタンが押されたとき
    if (btnShowPresets) {
        btnShowPresets.addEventListener('click', function() {
            menuView.style.display = 'none';
            presetView.style.display = 'block';
        });
    }

    // 「戻る」ボタンが押されたとき
    if (btnBackToMenu) {
        btnBackToMenu.addEventListener('click', function() {
            presetView.style.display = 'none';
            menuView.style.display = 'block';
        });
    }

    // モーダルを閉じたときに表示を最初に戻す
    const myModal = document.getElementById('BackImageModal');
    if (myModal) {
        myModal.addEventListener('hidden.bs.modal', function () {
            menuView.style.display = 'block';
            presetView.style.display = 'none';
        });
    }
});

// プレビューを表示してモーダルを閉じる
function updatePreview(url, presetId) {
    const previewImg = document.getElementById('current-bg-thumbnail');
    const previewContainer = document.getElementById('selected-preview');

    if (previewImg) previewImg.src = url;
    if (previewContainer) previewContainer.style.display = 'block';

    document.getElementById('selected_preset_id').value = presetId || '';

    const modalEl = document.getElementById('BackImageModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.hide();
}

// アプリ内画像をクリックしたとき
document.querySelectorAll('.preset-option').forEach(img => {
    img.addEventListener('click', () => updatePreview(img.src, img.dataset.id));
});

// 端末からファイルを選んだとき
document.getElementById('user-image').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => updatePreview(event.target.result, '');
        reader.readAsDataURL(file);
    }
});