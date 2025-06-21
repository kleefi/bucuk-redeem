export const fetchProvinsi = async () => {
  try {
    const res = await fetch(
      "https://vandemonica.github.io/api-wilayah-indonesia/api/"
    );
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error("Gagal fetch provinsi:", err);
    return [];
  }
};

export const fetchKabupaten = async (idProvinsi) => {
  try {
    const res = await fetch(
      `https://vandemonica.github.io/api-wilayah-indonesia/api/kabupaten/${idProvinsi}`
    );
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error("Gagal fetch kabupaten:", err);
    return [];
  }
};

export const fetchKecamatan = async (idProvinsi, idKabupaten) => {
  try {
    const res = await fetch(
      `https://vandemonica.github.io/api-wilayah-indonesia/api/kabupaten/${idProvinsi}/kecamatan/${idKabupaten}/`
    );
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error("Gagal fetch kecamatan:", err);
    return [];
  }
};
