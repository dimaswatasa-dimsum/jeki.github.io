const form = document.getElementById('formPendaftaran');
const foto = document.getElementById('foto');
const preview = document.getElementById('previewFoto');

foto.addEventListener('change', () => {
  const file = foto.files[0];
  if (!file) {
    preview.innerHTML = 'Belum ada foto';
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    preview.innerHTML = `<img src="${e.target.result}" alt="foto">`;
  };
  reader.readAsDataURL(file);
});

form.addEventListener('submit', e => {
  e.preventDefault();

  // Hapus pesan error lama
  document.querySelectorAll('.error').forEach(err => err.textContent = '');

  let valid = true;

  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const hp = document.getElementById('hp').value.trim();
  const gender = document.getElementById('gender').value;
  const alamat = document.getElementById('alamat').value.trim();
  const program = document.getElementById('program').value;
  const setuju = document.getElementById('setuju').checked;

  if (!nama) { document.getElementById('err-nama').textContent = 'Nama wajib diisi'; valid = false; }
  if (!email || !/\S+@\S+\.\S+/.test(email)) { document.getElementById('err-email').textContent = 'Email tidak valid'; valid = false; }
  if (!hp || hp.length < 10) { document.getElementById('err-hp').textContent = 'Nomor HP tidak valid'; valid = false; }
  if (!gender) { document.getElementById('err-gender').textContent = 'Pilih jenis kelamin'; valid = false; }
  if (!alamat) { document.getElementById('err-alamat').textContent = 'Alamat wajib diisi'; valid = false; }
  if (!program) { document.getElementById('err-program').textContent = 'Pilih program pendaftaran'; valid = false; }
  if (!setuju) { document.getElementById('err-setuju').textContent = 'Anda harus menyetujui syarat & ketentuan'; valid = false; }

  if (!valid) return;

  alert(`Pendaftaran berhasil!\n\nNama: ${nama}\nEmail: ${email}\nProgram: ${program}`);
  form.reset();
  preview.innerHTML = 'Belum ada foto';
});
