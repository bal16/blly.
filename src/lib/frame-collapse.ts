export const FRAME_EXIT_SHARE = 0.4;
export const SECTION_SV = 150;
export const RELEASE = (SECTION_SV - 100) / SECTION_SV;
export const HERO_EXIT_END_SV = SECTION_SV * (RELEASE + FRAME_EXIT_SHARE * (1 - RELEASE));
