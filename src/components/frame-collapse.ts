// Konstanta choreography frame-collapse yang dipakai bersama oleh panel-panel halaman
// (hero, SECTION B, dan nanti section setelahnya). Ubah rasa transisi di sini — semua
// panel tetap sinkron karena sama-sama membaca konstanta ini.

// Jendela larut inset samping (eras + rounded hemis) bagi selama masa keluar (masa
// exit sticky), selalu tepat 100sv. Nilainya tak tergantung tinggi section, jadi hero
// (range dihitung dari titik lepas sticky) dan panel pembuka (progress sendiri sejak
// masuk viewport) selalu larut pada scroll yang sama persis.
export const FRAME_EXIT_SHARE = 0.4;
