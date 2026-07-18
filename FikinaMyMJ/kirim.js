function kirimPesan() {
  const pesan = document.getElementById("pesan").value;

  if (pesan === "") {
    alert("Isi dulu ya cantikk🥰🥰");
    return;
  }

  const nomor = "6281311079567";

  const text = encodeURIComponent(pesan); // penting!

  const url = `https://wa.me/${nomor}?text=${text}`;

  window.open(url, "_blank");
}