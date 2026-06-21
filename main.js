$(document).ready(function() {
    // Menangkap event submit pada form
    $('form').on('submit', function(e) {
        e.preventDefault(); // Mencegah form terkirim/refresh sebelum divalidasi

        let formLengkap = true;
        let pesanError = "";
        let formIni = this; // Menyimpan referensi form

        // 1. Mencari semua input (text, email, date) dan textarea di dalam form
        $(this).find('input[type="text"], input[type="email"], input[type="date"], textarea').each(function() {
            let namaField = $(this).prev('label').text() || $(this).attr('name') || "Field";

            if ($(this).val().trim() === "") {
                formLengkap = false;
                $(this).addClass('is-invalid');
                pesanError += "- " + namaField + " harus diisi\n";
            } else {
                $(this).removeClass('is-invalid');
            }
        });

        // Cek apakah checkbox persetujuan sudah dicentang
        if (!$('input[required]').is(':checked')) {
            formLengkap = false;
            pesanError += "- Kotak persetujuan harus dicentang.\n";
        }

        // Pop-up Alert
        if (!formLengkap) {
            alert("PERINGATAN:\n\n" + pesanError);
        } else {
            // --- BAGIAN UPDATE: RESET DATA ---
            alert("BERHASIL!\nSemua data telah terisi dan permohonan Anda telah disimpan.");
            
            // Reset form menggunakan vanilla JS
            formIni.reset(); 
            
            // Opsional: Hapus semua class 'is-invalid' yang tersisa (jika ada)
            $(this).find('.is-invalid').removeClass('is-invalid');
            
        }
    });

    // Hilangkan border merah saat user mulai mengetik
    $('input, textarea').on('input', function() {
        if ($(this).val().trim() !== "") {
            $(this).removeClass('is-invalid');
        }
    });
});